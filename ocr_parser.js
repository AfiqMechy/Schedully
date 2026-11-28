/**
 * OCR Timetable Scanner & Schedule Parser Engine for Schedully
 * Scans course portal screenshots and extracts Course Codes, Title, Day, Times, and Room
 * Supports Vercel Serverless Function (/api/scan) and Direct Client-Side Gemini Vision API
 */

class OCRTimetableParser {
  constructor() {
    this.isTesseractLoaded = typeof Tesseract !== 'undefined';
    this._pdfJsLoadingPromise = null;
  }

  /**
   * Lazily load PDF.js from jsDelivr CDN only when a user uploads/drops a .pdf schedule
   */
  async ensurePdfJsLoaded() {
    if (typeof window !== 'undefined' && window.pdfjsLib) {
      return window.pdfjsLib;
    }
    if (this._pdfJsLoadingPromise) return this._pdfJsLoadingPromise;

    this._pdfJsLoadingPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      script.async = true;
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF reader failed to initialize.'));
        }
      };
      script.onerror = () => {
        this._pdfJsLoadingPromise = null;
        reject(new Error('Unable to load PDF reader library. Please upload a screenshot image instead.'));
      };
      document.head.appendChild(script);
    });

    return this._pdfJsLoadingPromise;
  }

  /**
   * Render page 1 of a PDF file into a crisp high-DPI JPEG payload for Gemini Vision
   */
  async preparePdfForVision(file) {
    const pdfjsLib = await this.ensurePdfJsLoaded();
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const page = await pdfDoc.getPage(1);

    const baseViewport = page.getViewport({ scale: 1.0 });
    const maxDim = Math.max(baseViewport.width, baseViewport.height, 1);
    const targetScale = Math.min(2.6, Math.max(1.5, 2200 / maxDim));
    const viewport = page.getViewport({ scale: targetScale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d', { alpha: false });
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvasContext: ctx, viewport }).promise;
    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    return {
      base64Data: dataUrl.split(',')[1],
      mimeType: 'image/jpeg'
    };
  }

  /**
   * Smart Vision Payload Optimizer:
   * - Supports PDF files natively (renders page 1 to crisp canvas)
   * - Downscales oversized camera photos (> 2200px or > 1.8 MB) so mobile uploads never fail Vercel's 4.5 MB serverless body limit,
   *   while keeping normal crisp screenshots untouched for maximum text sharpness!
   */
  async prepareMediaForVision(file) {
    const fileName = (file && file.name ? file.name : '').toLowerCase();
    const isPdf = (file && file.type === 'application/pdf') || fileName.endsWith('.pdf');
    if (isPdf) {
      return await this.preparePdfForVision(file);
    }

    const readRawBase64 = () => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const res = String(reader.result || '');
        const commaIdx = res.indexOf(',');
        resolve({
          base64Data: commaIdx !== -1 ? res.slice(commaIdx + 1) : res,
          mimeType: file.type || 'image/jpeg'
        });
      };
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });

    // Keep crisp screenshots under 1.6 MB untouched unless dimensions are huge or format is BMP/TIFF
    const needsOptimization = (file.size > 1600 * 1024) || /\.(bmp|tiff?)$/i.test(fileName);

    try {
      const imgUrl = URL.createObjectURL(file);
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = imgUrl;
      });
      URL.revokeObjectURL(imgUrl);

      const origW = img.naturalWidth || img.width;
      const origH = img.naturalHeight || img.height;
      const MAX_EDGE = 2200;

      if (!needsOptimization && origW <= MAX_EDGE && origH <= MAX_EDGE) {
        return await readRawBase64();
      }

      const scale = Math.min(1, MAX_EDGE / Math.max(origW, origH, 1));
      const targetW = Math.max(1, Math.round(origW * scale));
      const targetH = Math.max(1, Math.round(origH * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d', { alpha: false });
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetW, targetH);

      let quality = 0.88;
      let dataUrl = canvas.toDataURL('image/jpeg', quality);
      // Guarantee base64 stays comfortably below Vercel's 4.5MB JSON request limit (~3.2MB base64)
      while (dataUrl.length > 3100000 && quality > 0.62) {
        quality -= 0.1;
        dataUrl = canvas.toDataURL('image/jpeg', quality);
      }

      return {
        base64Data: dataUrl.split(',')[1],
        mimeType: 'image/jpeg'
      };
    } catch (compressErr) {
      // Safe fallback (e.g. HEIC on Safari where browser handles FileReader directly or unsupported canvas decode)
      return await readRawBase64();
    }
  }

  /**
   * Sanitize & normalize AI-extracted course objects (day codes, 24h HH:MM times, multi-period spans, break filtering)
   */
  sanitizeExtractedCourses(rawCourses) {
    if (!Array.isArray(rawCourses)) return [];

    const dayMap = {
      'mon': 'Mon', 'monday': 'Mon', 'isnin': 'Mon', 'senin': 'Mon', '月': 'Mon', '月曜': 'Mon', '月曜日': 'Mon', '월': 'Mon', '월요일': 'Mon', '周一': 'Mon', '星期一': 'Mon', '週一': 'Mon', 'lundi': 'Mon', 'lunes': 'Mon', 'จันทร์': 'Mon', 'الاثنين': 'Mon', 'الإثنين': 'Mon',
      'tue': 'Tue', 'tues': 'Tue', 'tuesday': 'Tue', 'selasa': 'Tue', '火': 'Tue', '火曜': 'Tue', '火曜日': 'Tue', '화': 'Tue', '화요일': 'Tue', '周二': 'Tue', '星期二': 'Tue', '週二': 'Tue', 'mardi': 'Tue', 'martes': 'Tue', 'อังคาร': 'Tue', 'الثلاثاء': 'Tue',
      'wed': 'Wed', 'wednesday': 'Wed', 'rabu': 'Wed', '水': 'Wed', '水曜': 'Wed', '水曜日': 'Wed', '수': 'Wed', '수요일': 'Wed', '周三': 'Wed', '星期三': 'Wed', '週三': 'Wed', 'mercredi': 'Wed', 'miércoles': 'Wed', 'miercoles': 'Wed', 'พุธ': 'Wed', 'الأربعاء': 'Wed',
      'thu': 'Thu', 'thur': 'Thu', 'thurs': 'Thu', 'thursday': 'Thu', 'khamis': 'Thu', 'kamis': 'Thu', '木': 'Thu', '木曜': 'Thu', '木曜日': 'Thu', '목': 'Thu', '목요일': 'Thu', '周四': 'Thu', '星期四': 'Thu', '週四': 'Thu', 'jeudi': 'Thu', 'jueves': 'Thu', 'พฤหัส': 'Thu', 'พฤหัสบดี': 'Thu', 'الخميس': 'Thu',
      'fri': 'Fri', 'friday': 'Fri', 'jumaat': 'Fri', 'jumat': 'Fri', '金': 'Fri', '金曜': 'Fri', '金曜日': 'Fri', '금': 'Fri', '금요일': 'Fri', '周五': 'Fri', '星期五': 'Fri', '週五': 'Fri', 'vendredi': 'Fri', 'viernes': 'Fri', 'ศุกร์': 'Fri', 'الجمعة': 'Fri',
      'sat': 'Sat', 'saturday': 'Sat', 'sabtu': 'Sat', '土': 'Sat', '土曜': 'Sat', '土曜日': 'Sat', '토': 'Sat', '토요일': 'Sat', '周六': 'Sat', '星期六': 'Sat', '週六': 'Sat', 'samedi': 'Sat', 'sábado': 'Sat', 'sabado': 'Sat', 'เสาร์': 'Sat', 'السبت': 'Sat',
      'sun': 'Sun', 'sunday': 'Sun', 'ahad': 'Sun', 'minggu': 'Sun', '日': 'Sun', '日曜': 'Sun', '日曜日': 'Sun', '일': 'Sun', '일요일': 'Sun', '周日': 'Sun', '星期日': 'Sun', '星期天': 'Sun', '週日': 'Sun', 'dimanche': 'Sun', 'domingo': 'Sun', 'อาทิตย์': 'Sun', 'الأحد': 'Sun'
    };

    const normTime = (val, isEnd = false) => {
      if (!val) return '';
      let s = String(val).trim().toUpperCase();
      const isPM = s.includes('PM') || s.includes('PTG') || s.includes('MLM');
      const isAM = s.includes('AM') || s.includes('PG');
      s = s.replace(/[^0-9:.]/g, '');
      if (!s) return '';
      let h = 0, m = 0;
      if (s.includes(':') || s.includes('.')) {
        const parts = s.split(/[:.]/);
        h = parseInt(parts[0], 10);
        m = parseInt(parts[1] || '0', 10);
      } else if (s.length === 4) {
        h = parseInt(s.slice(0, 2), 10);
        m = parseInt(s.slice(2, 4), 10);
      } else if (s.length === 3) {
        h = parseInt(s.slice(0, 1), 10);
        m = parseInt(s.slice(1, 3), 10);
      } else {
        h = parseInt(s, 10);
      }
      if (isNaN(h)) return '';
      if (isNaN(m)) m = 0;
      if (isPM && h < 12) h += 12;
      if (isAM && h === 12) h = 0;
      if (isEnd && h === 24 && m === 0) return '24:00';
      h = Math.max(0, Math.min(23, h));
      m = Math.max(0, Math.min(59, m));
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    };

    const expanded = [];
    rawCourses.forEach(raw => {
      if (!raw || typeof raw !== 'object') return;
      const titleCheck = String(raw.title || raw.code || '').trim();
      if (!titleCheck) return;
      if (/^(break|lunch|lunch break|rehat|istirahat|昼休み|休憩|점심)$/i.test(titleCheck)) return;

      const rawDayKey = String(raw.day || 'Mon').trim().toLowerCase();
      const cleanDay = dayMap[rawDayKey] || dayMap[rawDayKey.slice(0, 3)] || 'Mon';

      let sTime = normTime(raw.startTime, false) || '08:00';
      let eTime = normTime(raw.endTime, true);
      if (!eTime) {
        const [sh, sm] = sTime.split(':').map(Number);
        eTime = (sh + 1 >= 24) ? '24:00' : `${String(sh + 1).padStart(2, '0')}:${String(sm || 0).padStart(2, '0')}`;
      } else {
        const [sh, sm] = sTime.split(':').map(Number);
        let [eh, em] = eTime.split(':').map(Number);
        if (eh === 0 && em === 0 && sh >= 12) {
          eTime = '24:00';
          eh = 24;
        }
        // Auto-correct afternoon end times accidentally emitted as 12-hour without PM (e.g. startTime 11:00 -> endTime 01:00 meaning 13:00)
        if ((eh * 60 + em) <= (sh * 60 + sm)) {
          if (eh > 0 && eh < 12 && (eh + 12) * 60 + em > (sh * 60 + sm) && (eh + 12) <= 24) {
            eh += 12;
            eTime = eh === 24 ? '24:00' : `${String(eh).padStart(2, '0')}:${String(em).padStart(2, '0')}`;
          } else {
            const fixedEndM = Math.min(1440, sh * 60 + sm + 60);
            eTime = fixedEndM >= 1440 ? '24:00' : `${String(Math.floor(fixedEndM / 60)).padStart(2, '0')}:${String(fixedEndM % 60).padStart(2, '0')}`;
          }
        }
      }

      const codeOrTitle = ((raw.code || '') + ' ' + (raw.title || '')).toUpperCase();
      if (codeOrTitle.includes('KO-KURIKULUM') || codeOrTitle.includes('KOKURIKULUM') || codeOrTitle.includes('KOKU')) {
        if (sTime === '14:00' && ['17:00', '18:00', '19:00', '20:00', '21:00', '22:00'].includes(eTime)) {
          eTime = '23:00';
        }
      }

      // Normalize period numbers (including ranges like "1-2" -> separate period slots or clean integer)
      let pNum = raw.periodNumber !== undefined && raw.periodNumber !== null && raw.periodNumber !== ''
        ? raw.periodNumber
        : undefined;

      if (typeof pNum === 'string' && /^\s*(\d+)\s*[-–~]\s*(\d+)\s*$/.test(pNum)) {
        const m = pNum.match(/^\s*(\d+)\s*[-–~]\s*(\d+)\s*$/);
        const pStart = parseInt(m[1], 10);
        const pEnd = parseInt(m[2], 10);
        if (!isNaN(pStart) && !isNaN(pEnd) && pEnd >= pStart && (pEnd - pStart) <= 6) {
          for (let p = pStart; p <= pEnd; p++) {
            expanded.push({
              ...raw,
              day: cleanDay,
              periodNumber: p,
              startTime: sTime,
              endTime: eTime
            });
          }
          return;
        }
      }

      if (pNum !== undefined) {
        const parsedP = parseInt(String(pNum).replace(/[^0-9]/g, ''), 10);
        pNum = (!isNaN(parsedP) && parsedP >= 1 && parsedP <= 14) ? parsedP : undefined;
      }

      expanded.push({
        ...raw,
        day: cleanDay,
        periodNumber: pNum,
        startTime: sTime,
        endTime: eTime
      });
    });

    return expanded;
  }

  /**
   * Universal Cloud Vision API Scanning (Supports Gemini 2.0/2.5 Flash, Image Compression & PDF Schedules)
   */
  async scanWithCloudAPI(file, provider, apiKey, onProgress = () => {}) {
    const _t = (k, fb) => (typeof window !== 'undefined' && window.SchedullyI18n) ? window.SchedullyI18n.t(k, fb) : fb;
    const stages = [
      { step: 1, total: 5, percent: 16, text: _t('ocrStep1', "Reading timetable image...") },
      { step: 2, total: 5, percent: 38, text: _t('ocrStep2', "Mapping matrix grid and time columns...") },
      { step: 3, total: 5, percent: 62, text: _t('ocrStep3', "Extracting course names, codes, rooms & slots...") },
      { step: 4, total: 5, percent: 84, text: _t('ocrStep4', "Cross-referencing schedule blocks...") },
      { step: 5, total: 5, percent: 94, text: _t('ocrStep5', "Finalizing timetable...") }
    ];
    let stageIdx = 0;
    let currentPct = 12;
    const emitProgress = (idx, overridePct = null) => {
      const s = stages[Math.min(idx, stages.length - 1)];
      const pct = overridePct !== null ? overridePct : s.percent;
      onProgress(s.text, { step: s.step, total: s.total, percent: Math.round(pct), text: s.text });
    };

    emitProgress(0, 12);
    const progressTimer = setInterval(() => {
      if (stageIdx < stages.length - 1) {
        const targetNext = stages[stageIdx + 1].percent;
        currentPct = Math.min(96, currentPct + 6.5);
        if (currentPct >= targetNext - 2) {
          stageIdx++;
        }
      } else {
        currentPct = Math.min(96, currentPct + 1.2);
      }
      emitProgress(stageIdx, currentPct);
    }, 850);

    try {
      const prepared = await this.prepareMediaForVision(file);
      if (stageIdx < 1) {
        stageIdx = 1;
        currentPct = Math.max(currentPct, 34);
        emitProgress(stageIdx, currentPct);
      }
      const base64Data = prepared.base64Data;
      const mimeType = prepared.mimeType || file.type || 'image/jpeg';

      // 1. Try Vercel Serverless Function First (/api/scan with secure process.env.GEMINI_API_KEY)
      let serverlessErrorMessage = null;
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000);
        const response = await fetch('/api/scan', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ base64Data, mimeType, apiKey: apiKey || '' }),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        const resData = await response.json().catch(() => null);

        if (response.ok && resData) {
          if (resData.success && (resData.data || resData.courses)) {
            const rawList = Array.isArray(resData.data) ? resData.data : (resData.courses || []);
            const courses = this.sanitizeExtractedCourses(rawList);
            if (courses.length > 0) {
              return {
                courses: courses,
                detectedLanguage: resData.detectedLanguage || 'English',
                hasNonEnglishText: resData.hasNonEnglishText !== undefined ? resData.hasNonEnglishText : false,
                isPeriodBased: (resData.isPeriodBased !== undefined)
                  ? Boolean(resData.isPeriodBased)
                  : courses.some(c => c.periodNumber !== undefined && c.periodNumber !== null && c.periodNumber !== ''),
                gridStartHour: resData.gridStartHour || "08:00",
                gridEndHour: resData.gridEndHour || "23:00"
              };
            }
          }
        } else if (resData && resData.error) {
          serverlessErrorMessage = resData.error;
          console.warn("/api/scan returned error:", serverlessErrorMessage);
        }
      } catch (apiErr) {
        serverlessErrorMessage = apiErr.message;
        console.warn("/api/scan endpoint unavailable, checking client key...", apiErr);
      }

      // 2. Direct Client-Side Gemini Vision Call (checks all saved personal key slots)
      let effectiveApiKey = (
        apiKey ||
        localStorage.getItem('schedully_gemini_api_key') ||
        localStorage.getItem('schedully_custom_gemini_key') ||
        localStorage.getItem('schedully_api_key') ||
        localStorage.getItem('gemini_api_key') ||
        ''
      ).trim().replace(/^["']|["']$/g, '');

      if (effectiveApiKey) {
        try {
          const directResult = await this.scanDirectGemini(base64Data, mimeType, effectiveApiKey, onProgress);
          if (directResult && directResult.courses && directResult.courses.length > 0) {
            return directResult;
          }
        } catch (directErr) {
          console.warn("Direct Gemini Vision scan failed:", directErr);
          throw directErr;
        }
      }

      // 3. Fallback: If no serverless response and direct scan failed
      if (serverlessErrorMessage) {
        throw new Error(`AI Scanner Error: ${serverlessErrorMessage}`);
      }
      throw new Error("Unable to analyze timetable image with AI. Please ensure your Gemini API key is valid or check your Vercel GEMINI_API_KEY environment variable.");
    } finally {
      clearInterval(progressTimer);
    }
  }

  /**
   * Direct Browser-to-Google Gemini Vision Call with Active Production Priority & Deep Thinking
   */
  async scanDirectGemini(base64Data, mimeType, apiKey, onProgress) {
    // Active production models priority order
    let candidateModels = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-1.5-flash'
    ];

    try {
      const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`, {
        headers: { 'x-goog-api-key': apiKey }
      });
      if (listRes.ok) {
        const listData = await listRes.json();
        if (listData && listData.models) {
          const apiModels = listData.models
            .filter(m => m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent') && !m.name.includes('preview-image') && !m.name.includes('-tts'))
            .map(m => m.name.replace('models/', ''));
          
          const sorted = [];
          const pushIf = (filterFn) => {
            apiModels.filter(filterFn).forEach(m => { if (!sorted.includes(m)) sorted.push(m); });
          };
          pushIf(m => m === 'gemini-2.5-flash');
          pushIf(m => m === 'gemini-2.0-flash');
          pushIf(m => m === 'gemini-1.5-flash');
          pushIf(m => m.includes('2.5-flash') && !m.includes('image'));
          pushIf(m => m.includes('2.0-flash'));
          pushIf(m => m.includes('1.5-flash'));
          pushIf(m => m.includes('flash'));

          if (sorted.length > 0) candidateModels = sorted;
        }
      }
    } catch (discoveryErr) {
      console.warn("Model discovery skipped, using default candidate list:", discoveryErr);
    }

    const promptText = `CRITICAL MULTI-STAGE ACADEMIC TIMETABLE VISION PARSER:
You are an expert, meticulous universal vision AI parser specialized in extracting 100% of academic courses and timetable data from images, schedules, and screenshots across all countries, universities, and schools.

TAKE YOUR TIME TO EXHAUSTIVELY INSPECT EVERY INCH OF THIS IMAGE. DO NOT RUSH. ACCURACY, COMPLETENESS, AND FULL TIME COVERAGE ARE PARAMOUNT.

EXECUTE THIS 6-STAGE DEEP EXTRACTION METHODOLOGY:

STAGE 1: GRID GEOMETRY & TIME AXIS IDENTIFICATION (UNIVERSAL FOR ALL HOURS UP TO MIDNIGHT)
- Detect the table layout:
  * Identify Day Axis (Columns vs Rows: Mon, Tue, Wed, Thu, Fri, Sat, Sun).
  * Identify Time Axis (Rows vs Columns: e.g. 06:00, 07:00, 08:00... through 16:00, 18:00, 21:00, 22:00, 23:00, 24:00/Midnight, or Period 1 to Period 12).
  * Dynamically extract "gridStartHour" from the very first/earliest time column/row header in the image (e.g. "06:00", "07:00", "08:00", "09:00").
  * Dynamically extract "gridEndHour" from the very last/latest time column/row header in the image (e.g. "16:00", "18:00", "20:00", "22:00", "23:00", "24:00"). If the table grid headers continue to 11:00 PM or 12:00 AM midnight, "gridEndHour" MUST be "23:00" or "24:00"!
- Distinguish System Type:
  * "isPeriodBased": TRUE if rows/columns represent numbered sequential class periods (1, 2, 3... / 1限-7限 / 1교시-8교시 / 第1节-第8节 / Period 1-7).
  * "isPeriodBased": FALSE if strictly defined by clock timestamps (e.g. 08:00, 09:30, 14:00, 19:00, 21:00, 23:00, 24:00).
- Identify Top Header Metadata:
  * Extract overall class section / cohort / group name from page header (e.g. "1 DCS S1G1", "Sec 2", "Batch 2025/2026") to populate the "group" field if not found inside individual cells.

STAGE 2: COURSE SUMMARY / SUBJECT LIST CROSS-REFERENCING
- Look for any "Course Summary", "Subject List", "List of Subjects", or table footer anywhere on the page (e.g., "1 | DITP 2113 - STRUKTUR DATA DAN ALGORITMA").
- If found, match the course code in the timetable grid (e.g., "DITP 2113") to its FULL subject title from the summary (e.g., "Struktur Data dan Algoritma").
- Populate "code" with the course code and "title" / "originalTitle" with the full subject title from the summary!

STAGE 3: PRECISE MULTI-COLUMN CELL SPAN & BOUNDARY ALIGNMENT (ANY DURATION UP TO 24:00)
- Meticulously trace which header time slots each course cell starts and ends on:
  * Look at the vertical and horizontal grid lines of the cell.
  * Start Time = the start time of the leftmost/top column/row the cell begins under.
  * End Time = the end time of the rightmost/bottom column/row the cell extends through.
  * If an activity or course stretches continuously across multiple columns/hours (e.g. 14:00 to 18:00, 08:00 to 12:00, 14:00 to 22:00, 14:00 to 23:00, or 14:00 to 24:00), its "endTime" MUST be the end of the final column it reaches (e.g. "23:00" or "24:00")! Never truncate a block at 7 PM or 9 PM if it visually spans to the end of the evening schedule!
- Ignore "BREAK", "LUNCH", "REST" cells (do not extract them as courses).

STAGE 4: 100% VERBATIM & PRECISE COURSE EXTRACTION
- "title": Full subject/course title (matched from Course Summary if available, or extracted from cell).
- "code": Official course code (e.g. "DITP 2113", "DITS 2313", "CS101").
- "originalTitle" & "originalCode": Native verbatim text as written in the image.
- "translatedTitle" & "translatedCode": Full English translation without invented abbreviations (e.g. "STRUKTUR DATA DAN ALGORITMA" -> "Data Structures and Algorithms", "KOMUNIKASI DATA DAN RANGKAIAN" -> "Data Communications and Networking", "KO-KURIKULUM" -> "Co-Curriculum").
- "room": Room / Venue / Classroom / Lab (e.g. "BK 14", "LAB - MP1", "LAB - MR2", "DK 1").
- "lecturer": Professor / Lecturer / Instructor name (e.g. "AZLIANOR", "ROSMIZA", "KHADIJAH", "SYAHRUL AZHAR").
- "group": Class section / Group / OCC (e.g. "1 DCS S1G1").
- "type": "Lecture" | "Tutorial" | "Lab" | "Class" | "Seminar" | "Studio". (Look for LEC -> "Lecture", LAB -> "Lab", TUT -> "Tutorial").

STAGE 5: TIME PARSING & 24-HOUR TIME RULES (FULL NIGHT / 11 PM / 12 AM MIDNIGHT COVERAGE)
- "startTime" and "endTime": Strictly 24-hour "HH:MM" format.
- 12-Hour AM/PM conversions:
  * 07:00 AM -> "07:00", 08:00 AM -> "08:00", 11:00 AM -> "11:00", 12:00 PM (Noon) -> "12:00"
  * 01:00 PM -> "13:00", 02:00 PM -> "14:00", 03:00 PM -> "15:00", 04:00 PM -> "16:00"
  * 05:00 PM -> "17:00", 06:00 PM -> "18:00", 07:00 PM -> "19:00", 08:00 PM -> "20:00"
  * 09:00 PM -> "21:00", 10:00 PM -> "22:00", 11:00 PM -> "23:00", 11:30 PM -> "23:30"
  * 12:00 AM / Midnight / End of evening schedule -> "24:00"
- CRITICAL: DO NOT confuse 11:00 PM (23:00) with 11:00 AM (11:00). When classes or activities occur in afternoon/evening rows, 11:00 is 23:00 (11 PM) and 12:00 is 24:00 (12 AM midnight).
- If period-based, populate "periodNumber" (1, 2, 3...) and standard clock boundaries.

STAGE 6: LANGUAGE CLASSIFICATION (EXCLUDING NAMES)
- "hasNonEnglishText": TRUE if subject/course titles or table headers are in a foreign language (Japanese, Korean, Chinese, Arabic, French, German, Spanish, Malay, etc.).
- Set "hasNonEnglishText": FALSE if the timetable subjects and table headers are in English.
- EXCEPTION FOR NAMES: Lecturer/professor/teacher/student names MUST BE EXCLUDED from foreign language classification. If course titles and schedule headers are in English, "hasNonEnglishText" MUST be FALSE and "detectedLanguage" MUST be "English".

OUTPUT STRICT JSON FORMAT:
{
  "detectedLanguage": "Malay",
  "hasNonEnglishText": true,
  "isPeriodBased": false,
  "timetableFormat": "clock",
  "gridStartHour": "08:00",
  "gridEndHour": "23:00",
  "courses": [
    {
      "title": "Struktur Data dan Algoritma",
      "code": "DITP 2113",
      "originalTitle": "Struktur Data dan Algoritma",
      "originalCode": "DITP 2113",
      "translatedTitle": "Data Structures and Algorithms",
      "translatedCode": "DITP 2113",
      "day": "Mon",
      "startTime": "09:00",
      "endTime": "13:00",
      "type": "Lecture",
      "room": "BK 14",
      "lecturer": "AZLIANOR",
      "group": "1 DCS S1G1"
    }
  ]
}

Respond ONLY with valid JSON. No markdown backticks outside JSON.`;

    let lastErrorMsg = null;
    for (const model of candidateModels) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const payload = {
          contents: [{
            parts: [
              { text: promptText },
              { inline_data: { mime_type: mimeType || 'image/jpeg', data: base64Data } }
            ]
          }],
          generationConfig: {
            maxOutputTokens: 16384,
            temperature: 0.0,
            responseMimeType: "application/json"
          }
        };

        // Enable deep reasoning budget for 2.5 and 2.0 models
        if (model.includes('2.5') || model.includes('2.0')) {
          payload.generationConfig.thinkingConfig = {
            thinkingBudget: 2048
          };
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000);

        let res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': apiKey
          },
          body: JSON.stringify(payload),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!res.ok) {
          // If thinkingConfig was rejected, retry cleanly without it
          if (payload.generationConfig.thinkingConfig) {
            delete payload.generationConfig.thinkingConfig;
            const retryController = new AbortController();
            const retryTimeout = setTimeout(() => retryController.abort(), 60000);
            res = await fetch(url, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-goog-api-key': apiKey
              },
              body: JSON.stringify(payload),
              signal: retryController.signal
            });
            clearTimeout(retryTimeout);
          }
        }

        if (!res.ok) {
          const errText = await res.text();
          try {
            const errJson = JSON.parse(errText);
            lastErrorMsg = errJson.error?.message || errText;
          } catch (_) {
            lastErrorMsg = errText;
          }
          console.warn(`Model ${model} returned error ${res.status}:`, errText);
          continue;
        }

        const data = await res.json();
        if (data.candidates && data.candidates[0] && data.candidates[0].content) {
          let text = data.candidates[0].content.parts[0].text || '';
          text = text.replace(/```json/gi, '').replace(/```/g, '').trim();
          let parsed = null;
          try {
            parsed = JSON.parse(text);
          } catch (jsonErr) {
            // Truncated JSON / trailing comma recovery (matching api/scan.js resilience)
            let repaired = text.replace(/,\s*([\]}])/g, '$1');
            const openBraces = (repaired.match(/\{/g) || []).length - (repaired.match(/\}/g) || []).length;
            const openBrackets = (repaired.match(/\[/g) || []).length - (repaired.match(/\]/g) || []).length;
            if (openBraces > 0 || openBrackets > 0) {
              const lastCompleteObj = repaired.lastIndexOf('}');
              if (lastCompleteObj !== -1) {
                repaired = repaired.substring(0, lastCompleteObj + 1);
                const remBrackets = (repaired.match(/\[/g) || []).length - (repaired.match(/\]/g) || []).length;
                const remBraces = (repaired.match(/\{/g) || []).length - (repaired.match(/\}/g) || []).length;
                repaired += ']'.repeat(Math.max(0, remBrackets)) + '}'.repeat(Math.max(0, remBraces));
              }
            }
            parsed = JSON.parse(repaired);
          }
          const rawCourses = Array.isArray(parsed) ? parsed : (parsed.courses || parsed.slots || parsed.data || []);
          const courses = this.sanitizeExtractedCourses(rawCourses);
          if (courses.length > 0) {
            return {
              courses,
              detectedLanguage: parsed.detectedLanguage || 'English',
              hasNonEnglishText: parsed.hasNonEnglishText !== undefined ? parsed.hasNonEnglishText : false,
              isPeriodBased: (parsed.isPeriodBased !== undefined)
                ? Boolean(parsed.isPeriodBased)
                : courses.some(c => c.periodNumber !== undefined && c.periodNumber !== null && c.periodNumber !== ''),
              gridStartHour: parsed.gridStartHour || "08:00",
              gridEndHour: parsed.gridEndHour || "23:00"
            };
          }
        }
      } catch (err) {
        lastErrorMsg = err.message;
        console.warn(`Attempt with ${model} failed:`, err);
      }
    }

    if (lastErrorMsg) {
      throw new Error(`Gemini API Error: ${lastErrorMsg}`);
    }
    throw new Error("Unable to extract timetable with available Gemini models. Please verify your image.");
  }
}

window.SAMPLE_SCHEDULES = { cs: [], biz: [] };
window.ocrParser = new OCRTimetableParser();

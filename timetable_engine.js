/**
 * Timetable Factory Optimization Engine & iCal Exporter
 * Generates 4-Day Week, No-Gap, Night-Owl presets, checks clashes, and exports .ics files
 */

class TimetableEngine {
  constructor() {
    this.days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    this.timeSlots = [
      '08:00', '09:00', '10:00', '11:00', '12:00', 
      '13:00', '14:00', '15:00', '16:00', '17:00'
    ];
  }

  normalizeDayCode(dayStr) {
    const norm = String(dayStr || 'Mon').trim().toLowerCase();
    if (norm.startsWith('sun') || norm.includes('ahad') || norm.includes('minggu')) return 'Sun';
    if (norm.startsWith('mon') || norm.includes('isnin') || norm.includes('senin')) return 'Mon';
    if (norm.startsWith('tue') || norm.includes('selasa')) return 'Tue';
    if (norm.startsWith('wed') || norm.includes('rabu')) return 'Wed';
    if (norm.startsWith('thu') || norm.includes('khamis') || norm.includes('kamis')) return 'Thu';
    if (norm.startsWith('fri') || norm.includes('jumaat') || norm.includes('jumat')) return 'Fri';
    if (norm.startsWith('sat') || norm.includes('sabtu')) return 'Sat';
    return 'Mon';
  }

  /**
   * Detects if any 2 courses overlap in time and day (normalizes 'Friday' == 'Fri', handles 24:00/00:00)
   */
  detectClashes(courses) {
    const clashes = [];
    if (!Array.isArray(courses)) return clashes;
    for (let i = 0; i < courses.length; i++) {
      for (let j = i + 1; j < courses.length; j++) {
        const c1 = courses[i];
        const c2 = courses[j];
        if (!c1 || !c2) continue;

        if (this.normalizeDayCode(c1.day) === this.normalizeDayCode(c2.day)) {
          const s1 = this.timeToMinutes(c1.startTime);
          let e1 = this.timeToMinutes(c1.endTime);
          const s2 = this.timeToMinutes(c2.startTime);
          let e2 = this.timeToMinutes(c2.endTime);

          if (e1 <= s1 && (c1.endTime === '00:00' || c1.endTime === '24:00')) e1 = 1440;
          if (e2 <= s2 && (c2.endTime === '00:00' || c2.endTime === '24:00')) e2 = 1440;

          if (s1 < e2 && s2 < e1) {
            clashes.push({ c1, c2 });
          }
        }
      }
    }
    return clashes;
  }

  timeToMinutes(timeStr) {
    if (!timeStr) return 0;
    const [h, m] = timeStr.split(':').map(Number);
    let hour = isNaN(h) ? 0 : h;
    if (hour === 24) hour = 24;
    return (hour * 60) + (m || 0);
  }

  /**
   * Factory Preset Generators
   */
  generatePreset(baseCourses, presetType) {
    const cloned = JSON.parse(JSON.stringify(baseCourses));

    if (presetType === 'compressed') {
      // 4-Day Compressed Week: Shift any Friday classes to Thursday or Wednesday
      cloned.forEach(c => {
        if (c.day === 'Friday') {
          c.day = 'Thursday';
          c.startTime = '14:00';
          c.endTime = '16:00';
        }
      });
    } 
    else if (presetType === 'nightowl') {
      // Avoid 8:00 AM slots: Shift 8 AM classes to 10 AM or 14:00
      cloned.forEach(c => {
        if (c.startTime === '08:00') {
          c.startTime = '10:00';
          c.endTime = '12:00';
        }
      });
    }
    else if (presetType === 'nogap') {
      // No-Gap Efficiency: Group classes into consecutive morning/afternoon blocks
      const dayMap = {};
      cloned.forEach(c => {
        if (!dayMap[c.day]) dayMap[c.day] = [];
        dayMap[c.day].push(c);
      });

      Object.keys(dayMap).forEach(day => {
        const dayCourses = dayMap[day];
        let currentStart = 9 * 60; // 9:00 AM
        dayCourses.forEach(c => {
          const duration = this.timeToMinutes(c.endTime) - this.timeToMinutes(c.startTime);
          const startH = Math.floor(currentStart / 60).toString().padStart(2, '0');
          const startM = (currentStart % 60).toString().padStart(2, '0');
          c.startTime = `${startH}:${startM}`;
          
          const endTotal = currentStart + duration;
          const endH = Math.floor(endTotal / 60).toString().padStart(2, '0');
          const endM = (endTotal % 60).toString().padStart(2, '0');
          c.endTime = `${endH}:${endM}`;

          currentStart = endTotal; // consecutive!
        });
      });
    }

    return cloned;
  }

  /**
   * Environment detection helpers for bulletproof iOS / Android / In-App / Desktop export
   */
  getExportEnv() {
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    const isMobile = isIOS || isAndroid || /Mobile|Tablet/i.test(ua);
    const isInAppWebView = /Instagram|FBAN|FBAV|Line\/|MicroMessenger|TikTok|BytedanceWebview|Twitter|Snapchat|Telegram|WhatsApp/i.test(ua);
    return { isIOS, isAndroid, isMobile, isInAppWebView };
  }

  canNativeFileShare(file) {
    try {
      return !!(navigator.share && navigator.canShare && file && navigator.canShare({ files: [file] }));
    } catch (_) {
      return false;
    }
  }

  async shareFileNatively(blob, filename, mimeType = 'image/png', title = 'Schedully') {
    const file = new File([blob], filename, { type: mimeType, lastModified: Date.now() });
    if (!this.canNativeFileShare(file)) return { shared: false, cancelled: false };
    try {
      await navigator.share({
        files: [file],
        title: title || filename
      });
      return { shared: true, cancelled: false };
    } catch (err) {
      if (err && err.name === 'AbortError') {
        return { shared: false, cancelled: true };
      }
      return { shared: false, cancelled: false, error: err };
    }
  }

  /**
   * Direct native file download across Desktop, Android Chrome, iOS Safari & Fallbacks
   */
  async downloadBlobDirect(blob, filename) {
    // 1. Direct Object URL Download (Retained 60s so iOS Safari / Android Download Manager never revokes mid-write)
    try {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.rel = 'noopener';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        if (document.body.contains(link)) document.body.removeChild(link);
      }, 1500);
      setTimeout(() => {
        try { window.URL.revokeObjectURL(url); } catch (_) {}
      }, 60000);
      return true;
    } catch (e) {
      console.warn('Direct blob download failed, trying data URL:', e);
    }

    // 2. Base64 Data URL Fallback
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = function () {
        try {
          const dataUrl = reader.result;
          const a = document.createElement('a');
          a.href = dataUrl;
          a.download = filename;
          a.style.display = 'none';
          document.body.appendChild(a);
          a.click();
          setTimeout(() => {
            if (document.body.contains(a)) document.body.removeChild(a);
          }, 1500);
          resolve(true);
        } catch (_) {
          resolve(false);
        }
      };
      reader.onerror = () => resolve(false);
      reader.readAsDataURL(blob);
    });
  }

  /**
   * Helper: Smart cross-platform file delivery (iOS, Android, In-App WebViews & Desktop)
   * - Synchronously invoked gestures (.ics / .csv) can trigger native Share Sheet on mobile if desired,
   *   while desktop & standard browsers receive instant direct file downloads.
   * - Images on iOS / In-App WebViews (where async html2canvas expires user-gesture activation or `<a download>` is blocked)
   *   open the interactive Quick-Save & Share Sheet modal so users can 1-tap Share ("Save Image" to Photos) or long-press save!
   */
  async downloadOrShareFile(blob, filename, mimeType = 'image/png', options = {}) {
    const env = this.getExportEnv();
    const isImage = /^image\//i.test(mimeType);

    // If running on iOS or inside an In-App WebView (Instagram/LINE/TikTok/WeChat) for an exported wallpaper image,
    // show the interactive Save & Share Sheet (fresh user gesture for Web Share API -> "Save Image" to Camera Roll + Long-Press Image + Download)
    if (isImage && (env.isIOS || env.isInAppWebView) && typeof window.openExportReadySheet === 'function' && !options.forceDirectDownload) {
      window.openExportReadySheet(blob, filename, mimeType);
      return { mode: 'sheet' };
    }

    // If caller explicitly requested native share (and user activation is still live)
    if (options.preferNativeShare && env.isMobile) {
      const res = await this.shareFileNatively(blob, filename, mimeType, options.title || filename);
      if (res.shared || res.cancelled) return { mode: 'share', ...res };
    }

    // Standard direct download (Desktop Chrome/Edge/Firefox/Safari, Android Chrome, etc.)
    await this.downloadBlobDirect(blob, filename);

    // On Android / Mobile for images, also show a non-intrusive toast or allow quick share if in-app browser
    return { mode: 'download' };
  }

  /**
   * Resolves a course day string ('Mon', 'Monday', 'Tue', etc.) to JS weekday index (0=Sun .. 6=Sat)
   */
  resolveDayIndex(dayStr) {
    const norm = String(dayStr || 'Mon').trim().toLowerCase();
    if (norm.startsWith('sun')) return 0;
    if (norm.startsWith('mon')) return 1;
    if (norm.startsWith('tue')) return 2;
    if (norm.startsWith('wed')) return 3;
    if (norm.startsWith('thu')) return 4;
    if (norm.startsWith('fri')) return 5;
    if (norm.startsWith('sat')) return 6;
    return 1;
  }

  /**
   * Formats a local Date + "HH:MM" string into floating iCalendar local datetime "YYYYMMDDTHHMMSS"
   */
  formatICalLocalDateTime(dateObj, timeStr) {
    const yyyy = dateObj.getFullYear();
    const mm = String(dateObj.getMonth() + 1).padStart(2, '0');
    const dd = String(dateObj.getDate()).padStart(2, '0');
    const parts = String(timeStr || '09:00').split(':');
    let h = parseInt(parts[0], 10);
    let m = parseInt(parts[1], 10) || 0;
    if (isNaN(h)) h = 9;
    if (h >= 24) { h = 23; m = 59; }
    return `${yyyy}${mm}${dd}T${String(h).padStart(2, '0')}${String(m).padStart(2, '0')}00`;
  }

  escapeICalText(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  /**
   * Generates RFC-5545 compliant .ics (iCalendar) file for Apple Calendar, Google Calendar & Outlook
   * Uses accurate per-weekday upcoming dates and user's local timezone (no hardcoded timezone shift!)
   */
  exportToICal(courses, filename = 'schedully_schedule.ics') {
    const dayCodes = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
    const now = new Date();
    const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    // Anchor to Monday of the current week so every course lands on its exact weekday
    const currentDay = now.getDay(); // 0=Sun..6=Sat
    const diffToMonday = currentDay === 0 ? -6 : (1 - currentDay);
    const baseMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday);

    let icsData = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Schedully//Class Timetable & Lockscreen Maker//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'X-WR-CALNAME:Schedully Class Timetable'
    ];

    courses.forEach((c, idx) => {
      const targetDow = this.resolveDayIndex(c.day); // 0=Sun..6=Sat
      const offsetFromMonday = targetDow === 0 ? 6 : (targetDow - 1);
      const eventDate = new Date(baseMonday.getFullYear(), baseMonday.getMonth(), baseMonday.getDate() + offsetFromMonday);

      const dtStart = this.formatICalLocalDateTime(eventDate, c.startTime || '09:00');
      const dtEnd = this.formatICalLocalDateTime(eventDate, c.endTime || '10:00');
      const byDay = dayCodes[targetDow] || 'MO';

      const rawType = (c.type && c.type !== c.code) ? c.type : '';
      const summaryParts = [c.code, rawType || ((c.title && c.title !== c.code && c.title !== `${c.code} (${rawType})`) ? c.title : '')].filter(Boolean);
      const summary = this.escapeICalText(summaryParts.join(' - ') || 'Class');
      const location = this.escapeICalText(c.room || c.location || '');
      const descItems = [];
      if (rawType) descItems.push(`Type: ${rawType}`);
      if (c.lecturer) descItems.push(`Lecturer: ${c.lecturer}`);
      if (c.group) descItems.push(`Group: ${c.group}`);
      descItems.push('Generated by Schedully');
      const description = this.escapeICalText(descItems.join('\n'));

      icsData.push('BEGIN:VEVENT');
      icsData.push(`UID:schedully-${Date.now()}-${idx}@myschedully.app`);
      icsData.push(`DTSTAMP:${stamp}`);
      icsData.push(`SUMMARY:${summary}`);
      if (rawType) icsData.push(`X-SCHEDULLY-TYPE:${this.escapeICalText(rawType)}`);
      if (location) icsData.push(`LOCATION:${location}`);
      icsData.push(`DESCRIPTION:${description}`);
      icsData.push(`DTSTART:${dtStart}`);
      icsData.push(`DTEND:${dtEnd}`);
      icsData.push(`RRULE:FREQ=WEEKLY;BYDAY=${byDay};COUNT=16`);
      icsData.push('END:VEVENT');
    });

    icsData.push('END:VCALENDAR');

    const blob = new Blob([icsData.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    return this.downloadOrShareFile(blob, filename, 'text/calendar');
  }

  exportToCSV(courses, filename = 'schedully_schedule.csv') {
    let csvData = ['Course Code,Course Type,Day,Start Time,End Time,Location,Lecturer,Group'];
    courses.forEach(c => {
      const code = `"${(c.code || '').replace(/"/g, '""')}"`;
      const title = `"${(c.type || c.title || '').replace(/"/g, '""')}"`;
      const day = `"${(c.day || '').replace(/"/g, '""')}"`;
      const startTime = `"${(c.startTime || '').replace(/"/g, '""')}"`;
      const endTime = `"${(c.endTime || '').replace(/"/g, '""')}"`;
      const location = `"${(c.room || c.location || '').replace(/"/g, '""')}"`;
      const lecturer = `"${(c.lecturer || '').replace(/"/g, '""')}"`;
      const group = `"${(c.group || '').replace(/"/g, '""')}"`;
      csvData.push(`${code},${title},${day},${startTime},${endTime},${location},${lecturer},${group}`);
    });

    // Prepend UTF-8 BOM (\uFEFF) so Microsoft Excel, Numbers & WPS open Japanese/Chinese/Arabic/Korean/Thai text without mojibake
    const blob = new Blob(['\uFEFF' + csvData.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    return this.downloadOrShareFile(blob, filename, 'text/csv');
  }
}

window.timetableEngine = new TimetableEngine();

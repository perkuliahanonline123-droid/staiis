/* Tanggal Hijriah (Umm al-Qura) yang konsisten di semua browser */
(function () {
  var BULAN_HIJRI = [
    'Muharram', 'Safar', 'Rabiul Awal', 'Rabiul Akhir',
    'Jumadil Awal', 'Jumadil Akhir', 'Rajab', "Sya'ban",
    'Ramadhan', 'Syawal', "Dzulqa'dah", 'Dzulhijjah'
  ];

  function keHijriah(date) {
    try {
      var d = date instanceof Date ? date : new Date(date || Date.now());
      var fmt = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura-nu-latn', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        timeZone: 'Asia/Jakarta',
        numberingSystem: 'latn'
      });
      var parts = fmt.formatToParts(d);
      var day = '', month = '', year = '';
      parts.forEach(function (p) {
        if (p.type === 'day') day = p.value;
        else if (p.type === 'month') month = p.value;
        else if (p.type === 'year') year = p.value;
      });
      var m = parseInt(month, 10);
      var y = parseInt(year, 10);
      var dd = parseInt(day, 10);
      if (!dd || !m || !y || !BULAN_HIJRI[m - 1]) return '';
      return dd + ' ' + BULAN_HIJRI[m - 1] + ' ' + y + ' H';
    } catch (e) {
      return '';
    }
  }

  var BULAN_INDO = {
    januari: 1, februari: 2, maret: 3, april: 4, mei: 5, juni: 6,
    juli: 7, agustus: 8, september: 9, oktober: 10, november: 11, desember: 12
  };

  window.staiisHijriDariTanggal = function (teks) {
    if (!teks) return '';
    var m = String(teks).match(/(\d{1,2})\s+(Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)\s+(\d{4})/i);
    if (!m) return '';
    var bln = BULAN_INDO[m[2].toLowerCase()];
    if (!bln) return '';
    // jam 12:00 WIB = 05:00 UTC, agar tanggal tidak bergeser
    var d = new Date(Date.UTC(parseInt(m[3], 10), bln - 1, parseInt(m[1], 10), 5, 0, 0));
    return keHijriah(d);
  };

  window.staiisHijri = keHijriah;
})();

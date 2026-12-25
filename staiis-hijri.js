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

  window.staiisHijri = keHijriah;
})();

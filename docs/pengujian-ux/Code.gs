/** @OnlyCurrentDoc */

// Form kosong → menu ⋮ → Apps Script. Tempel di Code.gs, simpan,
// lalu jalankan buatKuesionerUX. Muat ulang editor Form untuk melihat hasil.
function buatKuesionerUX() {
  const form = FormApp.getActiveForm();
  if (!form) {
    throw new Error('Buka Apps Script dari menu titik tiga pada Google Form tujuan.');
  }

  const lock = LockService.getDocumentLock();
  lock.waitLock(30000);
  try {
    const properties = PropertiesService.getDocumentProperties();
    const key = 'quizClarityB.v1.' + form.getId();
    const status = properties.getProperty(key);
    if (status === 'selesai') {
      console.log('Kuesioner sudah tersedia. ' + form.getEditUrl());
      return;
    }

    const existing = form.getItems();
    const placeholder = existing.length === 1 && pertanyaanBawaan_(existing[0]);
    if (!status && existing.length > 0 && !placeholder) {
      throw new Error('Form ini sudah berisi pertanyaan. Jalankan dari Form kosong untuk membuat kuesioner.');
    }
    if (form.getResponses().length > 0) {
      throw new Error('Form ini sudah menerima respons. Gunakan Form kosong untuk putaran baru.');
    }

    properties.setProperty(key, 'menyusun');
    if (form.supportsAdvancedResponderPermissions() && form.isPublished()) {
      form.setPublished(false);
    }

    form.setTitle('Pengalaman Mengakses Kuis di Quiz Clarity')
      .setDescription('Kami sedang mempelajari bagaimana mahasiswa memahami informasi kuis dan menentukan langkah berikutnya. Anda akan mencoba prototipe melalui browser, lalu menceritakan pengalaman Anda. Perkiraan waktu 10–15 menit. Partisipasi sukarela dan Anda dapat berhenti kapan saja. Jawaban digunakan untuk evaluasi tugas Rekayasa Interaksi dan dilaporkan dengan kode peserta. Mohon gunakan data demo selama mencoba aplikasi.')
      .setIsQuiz(false)
      .setCollectEmail(false)
      .setLimitOneResponsePerUser(false)
      .setPublishingSummary(false)
      .setShuffleQuestions(false)
      .setProgressBar(true)
      .setConfirmationMessage('Terima kasih sudah meluangkan waktu. Pengalaman Anda membantu kami memperbaiki cara informasi kuis disajikan.');

    // Gunakan kembali item yang sudah dibuat bila eksekusi sebelumnya terputus.
    let index = 0;
    function item(kind, title) {
      const position = index++;
      const previous = existing[position];
      if (previous && previous.getTitle() && previous.getTitle() !== title &&
          !(position === 0 && placeholder)) {
        throw new Error('Isi Form telah berubah pada item ' + (position + 1) + '. Periksa item tersebut sebelum menjalankan ulang.');
      }
      const method = kind + 'Item';
      const current = previous ? previous['as' + method]() : form['add' + method]();
      return current.setTitle(title);
    }
    function pilihan(title, values) {
      return item('MultipleChoice', title).setChoiceValues(values).setRequired(true);
    }

    const consent = item('MultipleChoice', 'Apakah Anda bersedia mengikuti pengujian ini dan mengizinkan jawaban Anda digunakan untuk evaluasi tugas Rekayasa Interaksi?')
      .setRequired(true);
    const profile = item('PageBreak', 'Profil singkat');
    item('Text', 'Kode peserta, jika diberikan moderator.')
      .setHelpText('Contoh P03. Jika mengikuti secara mandiri tanpa kode, kosongkan kolom ini.')
      .setRequired(false);
    pilihan('Perangkat yang Anda gunakan untuk pengujian ini.', ['HP', 'Tablet', 'Laptop atau desktop']);
    pilihan('Seberapa sering Anda menggunakan LMS kampus?', ['Setiap hari', 'Beberapa kali seminggu', 'Sekali seminggu atau lebih jarang', 'Belum pernah']);
    pilihan('Bagaimana Anda mengikuti sesi ini?', ['Mandiri', 'Didampingi moderator']);

    item('PageBreak', 'Coba prototipe')
      .setHelpText('Buka https://quiz-clarity-eksperimen-b.vercel.app/ di tab baru. Simpan tab formulir ini. Gunakan perangkat seperti biasanya. Jika satu langkah terasa membingungkan, lanjutkan sejauh yang Anda bisa.');
    item('SectionHeader', 'T1. Coba Quiz 1 MK DPL')
      .setHelpText('Sejak halaman pertama muncul, tentukan apakah Anda bisa mengerjakannya sekarang dan apa yang membuat Anda yakin. Coba mulai sampai muncul pilihan berikutnya. Jika ditanya apakah ingin melanjutkan, batalkan dulu.');
    item('SectionHeader', 'T2. Buka Quiz 2 MK DPL — Arsitektur MVC')
      .setHelpText('Dari halaman kuis, temukan daftar kuis mata kuliah DPL-A. Buka Quiz 2 dan tentukan apa yang dibutuhkan untuk memulai. Setelah menemukannya, coba hingga masuk ke sesi pengerjaan. Jika mengikuti sesi mandiri dan diminta kode dari dosen, gunakan dpl2026. Jika didampingi, minta kode kepada moderator setelah Anda menjelaskan syarat yang terlihat.');
    item('SectionHeader', 'T3. Periksa Quiz 1 MK DPL (Susulan)')
      .setHelpText('Jika masih berada di sesi pengerjaan sebelumnya, selesaikan simulasi atau kembali lewat menu mata kuliah. Dari daftar DPL-A, buka kuis susulan dan tentukan langkah berikutnya. Jelajahi pilihan yang menurut Anda tepat. Bila muncul draf pesan, cukup baca. Setelah selesai, kembali ke tab formulir.');
    const access = item('MultipleChoice', 'Sejauh mana Anda dapat mencoba situs?').setRequired(true);

    const susPage = item('PageBreak', 'Pengalaman menggunakan situs')
      .setHelpText('Pilih satu angka berdasarkan pengalaman Anda. 1 = sangat tidak setuju, 2 = tidak setuju, 3 = netral, 4 = setuju, 5 = sangat setuju.');
    const statements = [
      'Saya ingin menggunakan Quiz Clarity secara rutin.',
      'Menurut saya, Quiz Clarity lebih rumit daripada yang diperlukan.',
      'Saya merasa Quiz Clarity mudah digunakan.',
      'Saya merasa perlu bantuan orang yang menguasai teknologi untuk bisa menggunakan Quiz Clarity.',
      'Menurut saya, berbagai fungsi di Quiz Clarity bekerja dengan baik satu sama lain.',
      'Saya menemukan banyak hal yang terasa tidak konsisten saat menggunakan Quiz Clarity.',
      'Menurut saya, kebanyakan orang akan cepat mempelajari cara menggunakan Quiz Clarity.',
      'Saya merasa kerepotan saat menggunakan Quiz Clarity.',
      'Saya merasa percaya diri saat menggunakan Quiz Clarity.',
      'Saya perlu mempelajari banyak hal sebelum bisa mulai menggunakan Quiz Clarity.',
    ];
    statements.forEach(function (statement, i) {
      item('Scale', 'Q' + (i + 1) + '. ' + statement)
        .setBounds(1, 5)
        .setLabels('Sangat tidak setuju', 'Sangat setuju')
        .setRequired(true);
    });

    item('PageBreak', 'Kritik dan saran');
    item('ParagraphText', 'Tugas mana yang terasa paling membingungkan? Ceritakan apa yang Anda lihat, apa yang Anda harapkan, dan apa yang terjadi.').setRequired(false);
    item('ParagraphText', 'Informasi atau bagian tampilan mana yang paling membantu Anda mengambil keputusan? Apa yang membuatnya membantu?').setRequired(false);
    item('ParagraphText', 'Jika satu hal bisa diubah untuk memudahkan Anda mengikuti kuis berikutnya, apa yang akan Anda ubah dan mengapa?').setRequired(false);

    const trouble = item('PageBreak', 'Kendala membuka situs');
    item('ParagraphText', 'Apa yang terlihat ketika Anda mencoba membuka situs?')
      .setHelpText('Sebutkan browser atau pesan yang tampil jika Anda mengingatnya. Mohon hindari menulis data pribadi.')
      .setRequired(false);

    const submit = FormApp.PageNavigationType.SUBMIT;
    consent.setChoices([
      consent.createChoice('Ya, saya bersedia', profile),
      consent.createChoice('Tidak bersedia', submit),
    ]);
    access.setChoices([
      access.createChoice('Saya berhasil mencoba semua tugas', susPage),
      access.createChoice('Saya mencoba setidaknya satu tugas', susPage),
      access.createChoice('Saya tidak dapat mencoba situs sama sekali', trouble),
    ]);
    // Batas halaman ini mengatur akhir halaman SEBELUM bagian kendala.
    // Loncat langsung ke bagian kendala tetap menampilkan pertanyaannya.
    trouble.setGoToPage(submit);

    properties.setProperty(key, 'selesai');
    console.log('Kuesioner siap dipratinjau. ' + form.getEditUrl());
  } finally {
    lock.releaseLock();
  }
}

function pertanyaanBawaan_(item) {
  if (item.getType() !== FormApp.ItemType.MULTIPLE_CHOICE) return false;
  const question = item.asMultipleChoiceItem();
  const title = (question.getTitle() || '').trim().toLowerCase();
  const choices = question.getChoices();
  return ['', 'untitled question', 'pertanyaan tanpa judul'].includes(title) &&
    !question.getHelpText() && !question.isRequired() && !question.hasOtherOption() &&
    choices.length <= 1 &&
    choices.every(function (choice) {
      return ['', 'option 1', 'opsi 1', 'pilihan 1'].includes(choice.getValue().trim().toLowerCase());
    });
}

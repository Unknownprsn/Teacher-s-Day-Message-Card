const defaultConfig = {
  teacher_name: "Amazing Teacher",
  student_name: "Your Student",
  letter_title: "Happy Teachers' Day!",
  message_text: "Happy Teachers' Day, Ma!\n\nThank you for being my first and most inspiring teacher. You may not teach in a classroom, but you have taught me the most important lessons in life—how to be kind, strong, and true to myself. You were the first person who guided me, believed in me, and showed me how to stand tall in this world.\n\nI owe so much of who I am today to your love, patience, and wisdom. You didn't just raise a daughter—you shaped a heart, a mind, and a dreamer.\n\nThank you, Ma, for always teaching with love. You will forever be my greatest teacher. I love you!!",
  image_url: "",
  envelope_color: "#FFB6C1",
  flap_color: "#FF69B4",
  letter_background: "#FFF8DC",
  text_color: "#654321",
  accent_color: "#D2691E"
};

let isEnvelopeOpen = false;

// Envelope open/close
document.getElementById('envelope').addEventListener('click', function(e) {
  if (!e.target.closest('.envelope-photo') && !isEnvelopeOpen) {
    this.classList.add('open');
    isEnvelopeOpen = true;
  }
});

document.getElementById('openButton').addEventListener('click', function(e) {
  e.stopPropagation();
  document.getElementById('letter').classList.add('unfolded');
});

document.getElementById('letter').addEventListener('click', function(e) {
  e.stopPropagation();
  if (this.classList.contains('unfolded') && !e.target.closest('.open-button')) {
    this.classList.remove('unfolded');
  }
});

// Image upload
document.getElementById('envelopePhoto').addEventListener('click', function(e) {
  e.stopPropagation();
  document.getElementById('envelopeImageUpload').click();
});

document.getElementById('envelopeImageUpload').addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const envelopeImage = document.getElementById('envelopeImage');
      const envelopePlaceholder = document.getElementById('envelopePlaceholder');
      envelopeImage.src = e.target.result;
      envelopeImage.style.display = 'block';
      envelopePlaceholder.style.display = 'none';
      if (window.elementSdk) {
        window.elementSdk.setConfig({ image_url: e.target.result });
      }
    };
    reader.readAsDataURL(file);
  }
});

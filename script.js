// تحديد العناصر
const commentBox = document.getElementById("commentBox");
const commentsSection = document.getElementById("commentsSection");

// دالة لإضافة تعليق
function addComment() {
  const commentText = commentBox.value.trim(); // إزالة الفراغات الزائدة

  if (commentText === "") {
    alert("من فضلك اكتب رأيك قبل الإرسال!");
    return;
  }

  // إنشاء div جديد للتعليق
  const newComment = document.createElement("p");
  newComment.textContent = commentText;

  // إضافة التعليق للقسم
  commentsSection.appendChild(newComment);

  // مسح النص من الـ textarea بعد الإرسال
  commentBox.value = "";
}

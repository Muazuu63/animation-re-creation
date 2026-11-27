// Subtitles timeline with highlight keywords and timing
const SUBTITLES = [
  { start: 0.0, end: 3.5, text: "আমি একদিন একজন ভিক্ষুককে", highlight: "ভিক্ষুককে" },
  { start: 3.5, end: 7.0, text: "১০০ টাকা দিয়েছিলাম।", highlight: "১০০" },
  { start: 7.0, end: 10.5, text: "এবং চা দোকানে বসে বন্ধুদের সাথে,", highlight: "বন্ধুদের" },
  { start: 10.5, end: 14.5, text: "গর্ব করে বলেছিলাম, কিছু করা উচিত।", highlight: "কিছু করা উচিত।" },
  { start: 14.5, end: 18.0, text: "আমার বাসার কাজের ছেলেটা,", highlight: "কাজের ছেলেটা" },
  { start: 18.0, end: 22.0, text: "সে দুইবার মনে করিয়ে দিয়েছিল।", highlight: "দুইবার" },
  { start: 22.0, end: 26.5, text: "আমি বলেছিলাম, \"কালকে দিচ্ছি।\"", highlight: "কালকে দিচ্ছি।" },
  { start: 26.5, end: 30.5, text: "আজ যখন সে কাজ শেষ করে যাচ্ছিল,", highlight: "কাজ শেষ করে" },
  { start: 30.5, end: 34.0, text: "আমি বললাম, \"কী হয়েছে?\"", highlight: "কী হয়েছে?" },
  { start: 34.0, end: 38.0, text: "সে বলল, \"বাসায় চাল নাই ভাইয়া।\"", highlight: "চাল নাই" },
  { start: 38.0, end: 42.0, text: "আমি মানিব্যাগ থেকে ১০০ টাকা বের করে দিলাম।", highlight: "১০০ টাকা" },
  { start: 42.0, end: 46.5, text: "কিন্তু যাওয়ার আগে... চাইতে পছন্দ করি না,", highlight: "চাইতে পছন্দ করি না" },
  { start: 46.5, end: 50.5, text: "সে কিন্তু কোনো দয়া চাইছে না,", highlight: "দয়া" },
  { start: 50.5, end: 54.5, text: "সে তার নিজের কষ্টের প্রাপ্য চাইছে।", highlight: "প্রাপ্য" },
  { start: 54.5, end: 58.5, text: "আমরা অপরিচিত মানুষকে ১০০ টাকা দান করে,", highlight: "১০০ টাকা দান" },
  { start: 58.5, end: 62.5, text: "নিজেকে অনেক বড় দাতা মনে করি,", highlight: "বড় দাতা" },
  { start: 62.5, end: 68.0, text: "কিন্তু নিজের দায়িত্বের টাকা দিতে ৫ দিন ঘুরিয়ে দেই।", highlight: "দায়িত্বের টাকা" },
  { start: 68.0, end: 72.5, text: "আল্লাহ কুরআনে আমানত তার হকদারের", highlight: "আমানত তার" },
  { start: 72.5, end: 78.0, text: "কাছে পৌঁছে দিতে এবং মানুষের মধ্যে ন্যায়বিচার করতে বলেছেন।", highlight: "ন্যায়বিচার" },
  { start: 78.0, end: 82.5, text: "কিন্তু আমাদের আশেপাশে এমন মানুষ,", highlight: "আশেপাশে" },
  { start: 82.5, end: 87.0, text: "আমরা লাখ টাকার দান করার স্বপ্ন দেখি,", highlight: "দান করার" },
  { start: 87.0, end: 91.6, text: "মানুষের হকগুলো ঠিকমতো আদায় করছ তো?", highlight: "হকগুলো ঠিকমতো" }
];

if (typeof module !== 'undefined') module.exports = { SUBTITLES };

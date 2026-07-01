// قائمة شاملة بجميع محافظات ومدن وقرى مصر
// Complete list of all Egyptian governorates, cities, and villages

export interface EgyptLocation {
  name: string;
  nameAr: string;
  lat: number;
  lon: number;
  type: 'governorate' | 'city' | 'town' | 'village';
  governorate?: string;
}

export const EGYPT_LOCATIONS: EgyptLocation[] = [
  // محافظة القاهرة
  { name: 'Cairo', nameAr: 'القاهرة', lat: 30.0444, lon: 31.2357, type: 'governorate' },
  { name: 'Nasr City', nameAr: 'مدينة نصر', lat: 30.0626, lon: 31.3549, type: 'city', governorate: 'Cairo' },
  { name: 'Heliopolis', nameAr: 'مصر الجديدة', lat: 30.0908, lon: 31.3220, type: 'city', governorate: 'Cairo' },
  { name: 'Maadi', nameAr: 'المعادي', lat: 29.9602, lon: 31.2569, type: 'city', governorate: 'Cairo' },
  { name: 'Helwan', nameAr: 'حلوان', lat: 29.8500, lon: 31.3342, type: 'city', governorate: 'Cairo' },
  { name: 'Shubra', nameAr: 'شبرا', lat: 30.1088, lon: 31.2453, type: 'city', governorate: 'Cairo' },
  { name: '15 May City', nameAr: 'مدينة 15 مايو', lat: 29.8714, lon: 31.1114, type: 'city', governorate: 'Cairo' },

  // محافظة الجيزة
  { name: 'Giza', nameAr: 'الجيزة', lat: 30.0131, lon: 31.2089, type: 'governorate' },
  { name: 'Dokki', nameAr: 'الدقي', lat: 30.0388, lon: 31.2121, type: 'city', governorate: 'Giza' },
  { name: 'Mohandessin', nameAr: 'المهندسين', lat: 30.0615, lon: 31.2001, type: 'city', governorate: 'Giza' },
  { name: 'Haram', nameAr: 'الهرم', lat: 29.9892, lon: 31.1700, type: 'city', governorate: 'Giza' },
  { name: '6th of October City', nameAr: 'مدينة 6 أكتوبر', lat: 29.9602, lon: 30.9380, type: 'city', governorate: 'Giza' },
  { name: 'Sheikh Zayed City', nameAr: 'مدينة الشيخ زايد', lat: 30.0181, lon: 30.9717, type: 'city', governorate: 'Giza' },
  { name: 'Badrasheen', nameAr: 'البدرشين', lat: 29.7000, lon: 31.2667, type: 'town', governorate: 'Giza' },
  { name: 'Atfih', nameAr: 'أطفيح', lat: 29.5167, lon: 31.3167, type: 'town', governorate: 'Giza' },
  { name: 'El Ayat', nameAr: 'العياط', lat: 29.6167, lon: 31.2167, type: 'town', governorate: 'Giza' },
  { name: 'Al Saff', nameAr: 'الصف', lat: 29.6167, lon: 31.2833, type: 'town', governorate: 'Giza' },
  { name: 'Awsim', nameAr: 'أوسيم', lat: 30.1167, lon: 31.1333, type: 'town', governorate: 'Giza' },

  // محافظة الإسكندرية
  { name: 'Alexandria', nameAr: 'الإسكندرية', lat: 31.2001, lon: 29.9187, type: 'governorate' },
  { name: 'Montaza', nameAr: 'المنتزة', lat: 31.2833, lon: 30.0167, type: 'city', governorate: 'Alexandria' },
  { name: 'Borg El Arab', nameAr: 'برج العرب', lat: 30.9167, lon: 29.5667, type: 'city', governorate: 'Alexandria' },
  { name: 'Amreya', nameAr: 'العامرية', lat: 31.0333, lon: 29.9333, type: 'city', governorate: 'Alexandria' },

  // محافظة بني سويف
  { name: 'Beni Suef', nameAr: 'بني سويف', lat: 29.0661, lon: 31.0994, type: 'governorate' },
  { name: 'Beba', nameAr: 'ببا', lat: 29.0840, lon: 31.1750, type: 'town', governorate: 'Beni Suef' },
  { name: 'Samasta', nameAr: 'سمسطا', lat: 29.2167, lon: 31.1500, type: 'town', governorate: 'Beni Suef' },
  { name: 'Al Wasta', nameAr: 'الواسطى', lat: 29.3383, lon: 31.2031, type: 'town', governorate: 'Beni Suef' },
  { name: 'Ihnasya', nameAr: 'إهناسيا', lat: 29.0833, lon: 30.9333, type: 'town', governorate: 'Beni Suef' },
  { name: 'Al Fashn', nameAr: 'الفشن', lat: 28.8167, lon: 30.9000, type: 'town', governorate: 'Beni Suef' },
  { name: 'Naser', nameAr: 'ناصر', lat: 29.1167, lon: 31.0833, type: 'town', governorate: 'Beni Suef' },
  { name: 'New Beni Suef', nameAr: 'بني سويف الجديدة', lat: 29.0500, lon: 31.1500, type: 'city', governorate: 'Beni Suef' },

  // محافظة الفيوم
  { name: 'Faiyum', nameAr: 'الفيوم', lat: 29.3084, lon: 30.8428, type: 'governorate' },
  { name: 'Tamiya', nameAr: 'طامية', lat: 29.4667, lon: 30.9667, type: 'town', governorate: 'Faiyum' },
  { name: 'Ibsheway', nameAr: 'إبشواي', lat: 29.3667, lon: 30.6833, type: 'town', governorate: 'Faiyum' },
  { name: 'Itsa', nameAr: 'إطسا', lat: 29.2333, lon: 30.7833, type: 'town', governorate: 'Faiyum' },
  { name: 'Sinnuris', nameAr: 'سنورس', lat: 29.0667, lon: 30.9167, type: 'town', governorate: 'Faiyum' },
  { name: 'Yusuf Al Seddik', nameAr: 'يوسف الصديق', lat: 29.3333, lon: 30.8000, type: 'town', governorate: 'Faiyum' },

  // محافظة المنيا
  { name: 'Minya', nameAr: 'المنيا', lat: 28.0871, lon: 30.7618, type: 'governorate' },
  { name: 'Mallawi', nameAr: 'ملوي', lat: 27.7333, lon: 30.8333, type: 'city', governorate: 'Minya' },
  { name: 'Samalut', nameAr: 'سمالوط', lat: 28.3000, lon: 30.7167, type: 'city', governorate: 'Minya' },
  { name: 'Matay', nameAr: 'مطاي', lat: 28.4167, lon: 30.7833, type: 'city', governorate: 'Minya' },
  { name: 'Beni Mazar', nameAr: 'بني مزار', lat: 28.4939, lon: 30.8008, type: 'city', governorate: 'Minya' },
  { name: 'Maghagha', nameAr: 'مغاغة', lat: 28.6500, lon: 30.8333, type: 'city', governorate: 'Minya' },
  { name: 'Abu Qurqas', nameAr: 'أبو قرقاص', lat: 27.9333, lon: 30.8333, type: 'town', governorate: 'Minya' },
  { name: 'Deir Mawas', nameAr: 'دير مواس', lat: 27.6500, lon: 30.8500, type: 'town', governorate: 'Minya' },
  { name: 'Al Adwa', nameAr: 'العدوة', lat: 28.2167, lon: 30.8000, type: 'town', governorate: 'Minya' },

  // محافظة أسيوط
  { name: 'Asyut', nameAr: 'أسيوط', lat: 27.1783, lon: 31.1859, type: 'governorate' },
  { name: 'Abnub', nameAr: 'أبنوب', lat: 27.2667, lon: 31.1500, type: 'town', governorate: 'Asyut' },
  { name: 'Manfalut', nameAr: 'منفلوط', lat: 27.3167, lon: 30.9667, type: 'town', governorate: 'Asyut' },
  { name: 'Dayrut', nameAr: 'ديروط', lat: 27.5500, lon: 30.8167, type: 'town', governorate: 'Asyut' },
  { name: 'Abu Tig', nameAr: 'أبوتيج', lat: 27.0500, lon: 31.3167, type: 'town', governorate: 'Asyut' },
  { name: 'Al Qusiya', nameAr: 'القوصية', lat: 27.4333, lon: 30.8167, type: 'town', governorate: 'Asyut' },
  { name: 'Al Badari', nameAr: 'البداري', lat: 26.9833, lon: 31.5167, type: 'town', governorate: 'Asyut' },
  { name: 'Sahel Selim', nameAr: 'ساحل سليم', lat: 27.1333, lon: 31.0167, type: 'town', governorate: 'Asyut' },
  { name: 'Al Ghanayem', nameAr: 'الغنايم', lat: 27.2000, lon: 31.2500, type: 'town', governorate: 'Asyut' },
  { name: 'Sadfa', nameAr: 'صدفا', lat: 27.0833, lon: 31.1667, type: 'town', governorate: 'Asyut' },
  { name: 'Al Fath', nameAr: 'الفتح', lat: 26.9167, lon: 31.3500, type: 'town', governorate: 'Asyut' },

  // محافظة سوهاج
  { name: 'Sohag', nameAr: 'سوهاج', lat: 26.5569, lon: 31.6948, type: 'governorate' },
  { name: 'Akhmim', nameAr: 'أخميم', lat: 26.5667, lon: 31.7500, type: 'city', governorate: 'Sohag' },
  { name: 'Girga', nameAr: 'جرجا', lat: 26.3333, lon: 31.8833, type: 'city', governorate: 'Sohag' },
  { name: 'Al Balyana', nameAr: 'البلينا', lat: 26.3667, lon: 32.0000, type: 'town', governorate: 'Sohag' },
  { name: 'Al Maragha', nameAr: 'المراغة', lat: 26.7667, lon: 31.6167, type: 'town', governorate: 'Sohag' },
  { name: 'Tahta', nameAr: 'طهطا', lat: 26.7667, lon: 31.5000, type: 'town', governorate: 'Sohag' },
  { name: 'Dar El Salam', nameAr: 'دار السلام', lat: 26.5167, lon: 31.5833, type: 'town', governorate: 'Sohag' },
  { name: 'Juhayna', nameAr: 'جهينة', lat: 26.6333, lon: 31.5167, type: 'town', governorate: 'Sohag' },
  { name: 'Saqultah', nameAr: 'ساقلته', lat: 26.8667, lon: 31.6500, type: 'town', governorate: 'Sohag' },
  { name: 'Tima', nameAr: 'طما', lat: 26.7000, lon: 31.8000, type: 'town', governorate: 'Sohag' },

  // محافظة قنا
  { name: 'Qena', nameAr: 'قنا', lat: 26.1551, lon: 32.7160, type: 'governorate' },
  { name: 'Qus', nameAr: 'قوص', lat: 25.9167, lon: 32.7667, type: 'town', governorate: 'Qena' },
  { name: 'Naqada', nameAr: 'نقادة', lat: 25.8833, lon: 32.7333, type: 'town', governorate: 'Qena' },
  { name: 'Dishna', nameAr: 'دشنة', lat: 26.1167, lon: 32.4667, type: 'town', governorate: 'Qena' },
  { name: 'Al Waqf', nameAr: 'الوقف', lat: 26.2667, lon: 32.6833, type: 'town', governorate: 'Qena' },
  { name: 'Qift', nameAr: 'قفط', lat: 25.9833, lon: 32.8167, type: 'town', governorate: 'Qena' },
  { name: 'Farshut', nameAr: 'فرشوط', lat: 26.0500, lon: 32.1667, type: 'town', governorate: 'Qena' },
  { name: 'Nag Hammadi', nameAr: 'نجع حمادي', lat: 26.0500, lon: 32.2500, type: 'city', governorate: 'Qena' },

  // محافظة الأقصر
  { name: 'Luxor', nameAr: 'الأقصر', lat: 25.6872, lon: 32.6396, type: 'governorate' },
  { name: 'Armant', nameAr: 'أرمنت', lat: 25.6167, lon: 32.5333, type: 'town', governorate: 'Luxor' },
  { name: 'Esna', nameAr: 'إسنا', lat: 25.2928, lon: 32.5531, type: 'town', governorate: 'Luxor' },
  { name: 'Al Tud', nameAr: 'الطود', lat: 25.6500, lon: 32.6333, type: 'town', governorate: 'Luxor' },

  // محافظة أسوان
  { name: 'Aswan', nameAr: 'أسوان', lat: 24.0889, lon: 32.8998, type: 'governorate' },
  { name: 'Kom Ombo', nameAr: 'كوم أمبو', lat: 24.4667, lon: 32.9500, type: 'town', governorate: 'Aswan' },
  { name: 'Daraw', nameAr: 'دراو', lat: 24.4333, lon: 32.9167, type: 'town', governorate: 'Aswan' },
  { name: 'Edfu', nameAr: 'إدفو', lat: 24.9792, lon: 32.8739, type: 'town', governorate: 'Aswan' },
  { name: 'Abu Simbel', nameAr: 'أبو سمبل', lat: 22.3372, lon: 31.6258, type: 'village', governorate: 'Aswan' },

  // محافظة الدقهلية
  { name: 'Dakahlia', nameAr: 'الدقهلية', lat: 31.0409, lon: 31.3785, type: 'governorate' },
  { name: 'Mansoura', nameAr: 'المنصورة', lat: 31.0409, lon: 31.3785, type: 'city', governorate: 'Dakahlia' },
  { name: 'Mit Ghamr', nameAr: 'ميت غمر', lat: 30.7167, lon: 31.2500, type: 'city', governorate: 'Dakahlia' },
  { name: 'Dekernes', nameAr: 'دكرنس', lat: 30.9667, lon: 31.5833, type: 'city', governorate: 'Dakahlia' },
  { name: 'Talkha', nameAr: 'طلخا', lat: 31.0500, lon: 31.3833, type: 'city', governorate: 'Dakahlia' },
  { name: 'Aga', nameAr: 'أجا', lat: 30.9417, lon: 31.2889, type: 'town', governorate: 'Dakahlia' },
  { name: 'Sherbin', nameAr: 'شربين', lat: 31.2000, lon: 31.5167, type: 'town', governorate: 'Dakahlia' },
  { name: 'Belqas', nameAr: 'بلقاس', lat: 31.2167, lon: 31.3500, type: 'town', governorate: 'Dakahlia' },
  { name: 'Mit Salsil', nameAr: 'ميت سلسيل', lat: 30.8667, lon: 31.3333, type: 'town', governorate: 'Dakahlia' },
  { name: 'Al Sinbillawayn', nameAr: 'السنبلاوين', lat: 30.9167, lon: 31.4667, type: 'town', governorate: 'Dakahlia' },
  { name: 'Minyat al Nasr', nameAr: 'منية النصر', lat: 31.0000, lon: 31.6667, type: 'town', governorate: 'Dakahlia' },

  // محافظة الغربية
  { name: 'Gharbia', nameAr: 'الغربية', lat: 30.7865, lon: 31.0004, type: 'governorate' },
  { name: 'Tanta', nameAr: 'طنطا', lat: 30.7865, lon: 31.0004, type: 'city', governorate: 'Gharbia' },
  { name: 'Mahalla', nameAr: 'المحلة الكبرى', lat: 30.9700, lon: 31.1669, type: 'city', governorate: 'Gharbia' },
  { name: 'Kafr El Zayat', nameAr: 'كفر الزيات', lat: 30.8250, lon: 30.8181, type: 'city', governorate: 'Gharbia' },
  { name: 'Zefta', nameAr: 'زفتى', lat: 30.7142, lon: 31.2444, type: 'town', governorate: 'Gharbia' },
  { name: 'Samannud', nameAr: 'سمنود', lat: 30.9667, lon: 31.2500, type: 'town', governorate: 'Gharbia' },
  { name: 'Basyoun', nameAr: 'بسيون', lat: 30.8667, lon: 31.0333, type: 'town', governorate: 'Gharbia' },
  { name: 'Qutour', nameAr: 'قطور', lat: 30.9667, lon: 31.0167, type: 'town', governorate: 'Gharbia' },
  { name: 'Al Santa', nameAr: 'السنطة', lat: 30.8333, lon: 30.9833, type: 'town', governorate: 'Gharbia' },

  // محافظة المنوفية
  { name: 'Monufia', nameAr: 'المنوفية', lat: 30.5972, lon: 30.9876, type: 'governorate' },
  { name: 'Shibin El Kom', nameAr: 'شبين الكوم', lat: 30.5528, lon: 31.0089, type: 'city', governorate: 'Monufia' },
  { name: 'Menouf', nameAr: 'منوف', lat: 30.4667, lon: 30.9333, type: 'town', governorate: 'Monufia' },
  { name: 'Ashmoun', nameAr: 'أشمون', lat: 30.3000, lon: 30.9833, type: 'town', governorate: 'Monufia' },
  { name: 'Quesna', nameAr: 'قويسنا', lat: 30.5667, lon: 31.1167, type: 'town', governorate: 'Monufia' },
  { name: 'Berket El Sab', nameAr: 'بركة السبع', lat: 30.6833, lon: 30.7833, type: 'town', governorate: 'Monufia' },
  { name: 'Sadat City', nameAr: 'مدينة السادات', lat: 30.3833, lon: 30.5833, type: 'city', governorate: 'Monufia' },
  { name: 'Tala', nameAr: 'تلا', lat: 30.6833, lon: 31.0000, type: 'town', governorate: 'Monufia' },
  { name: 'Al Bagour', nameAr: 'الباجور', lat: 30.4333, lon: 31.0000, type: 'town', governorate: 'Monufia' },
  { name: 'Sers El Layan', nameAr: 'سرس الليان', lat: 30.5500, lon: 30.9000, type: 'town', governorate: 'Monufia' },

  // محافظة القليوبية
  { name: 'Qalyubia', nameAr: 'القليوبية', lat: 30.1792, lon: 31.2045, type: 'governorate' },
  { name: 'Banha', nameAr: 'بنها', lat: 30.4667, lon: 31.1833, type: 'city', governorate: 'Qalyubia' },
  { name: 'Qalyub', nameAr: 'قليوب', lat: 30.1792, lon: 31.2045, type: 'city', governorate: 'Qalyubia' },
  { name: 'Shubra El Kheima', nameAr: 'شبرا الخيمة', lat: 30.1286, lon: 31.2422, type: 'city', governorate: 'Qalyubia' },
  { name: 'Obour City', nameAr: 'مدينة العبور', lat: 30.2167, lon: 31.4667, type: 'city', governorate: 'Qalyubia' },
  { name: 'Khanka', nameAr: 'الخانكة', lat: 30.2167, lon: 31.3667, type: 'town', governorate: 'Qalyubia' },
  { name: 'Kafr Shukr', nameAr: 'كفر شكر', lat: 30.5667, lon: 31.3000, type: 'town', governorate: 'Qalyubia' },
  { name: 'Toukh', nameAr: 'طوخ', lat: 30.3500, lon: 31.2000, type: 'town', governorate: 'Qalyubia' },
  { name: 'Qaha', nameAr: 'قها', lat: 30.4333, lon: 31.2000, type: 'town', governorate: 'Qalyubia' },
  { name: 'Shibin Al Qanater', nameAr: 'شبين القناطر', lat: 30.3167, lon: 31.3167, type: 'town', governorate: 'Qalyubia' },

  // محافظة كفر الشيخ
  { name: 'Kafr El Sheikh', nameAr: 'كفر الشيخ', lat: 31.1107, lon: 30.9388, type: 'governorate' },
  { name: 'Desouk', nameAr: 'دسوق', lat: 31.1333, lon: 30.6500, type: 'city', governorate: 'Kafr El Sheikh' },
  { name: 'Fuwwah', nameAr: 'فوه', lat: 31.2000, lon: 30.5500, type: 'town', governorate: 'Kafr El Sheikh' },
  { name: 'Metobas', nameAr: 'مطوبس', lat: 31.2500, lon: 30.6833, type: 'town', governorate: 'Kafr El Sheikh' },
  { name: 'Baltim', nameAr: 'بلطيم', lat: 31.5667, lon: 31.0667, type: 'town', governorate: 'Kafr El Sheikh' },
  { name: 'Sidi Salem', nameAr: 'سيدي سالم', lat: 31.2667, lon: 30.7833, type: 'town', governorate: 'Kafr El Sheikh' },
  { name: 'Qallin', nameAr: 'قلين', lat: 30.9833, lon: 31.1333, type: 'town', governorate: 'Kafr El Sheikh' },
  { name: 'Biyala', nameAr: 'بيلا', lat: 31.1833, lon: 31.0167, type: 'town', governorate: 'Kafr El Sheikh' },

  // محافظة دمياط
  { name: 'Damietta', nameAr: 'دمياط', lat: 31.4175, lon: 31.8144, type: 'governorate' },
  { name: 'New Damietta', nameAr: 'دمياط الجديدة', lat: 31.4667, lon: 31.7500, type: 'city', governorate: 'Damietta' },
  { name: 'Ras El Bar', nameAr: 'رأس البر', lat: 31.5000, lon: 31.8500, type: 'town', governorate: 'Damietta' },
  { name: 'Faraskur', nameAr: 'فارسكور', lat: 31.3167, lon: 31.7167, type: 'town', governorate: 'Damietta' },
  { name: 'Zarqa', nameAr: 'الزرقا', lat: 31.4333, lon: 31.6667, type: 'town', governorate: 'Damietta' },
  { name: 'Kafr Saad', nameAr: 'كفر سعد', lat: 31.3667, lon: 31.6333, type: 'town', governorate: 'Damietta' },

  // محافظة الشرقية
  { name: 'Sharqia', nameAr: 'الشرقية', lat: 30.7327, lon: 31.5029, type: 'governorate' },
  { name: 'Zagazig', nameAr: 'الزقازيق', lat: 30.5877, lon: 31.5029, type: 'city', governorate: 'Sharqia' },
  { name: 'Bilbeis', nameAr: 'بلبيس', lat: 30.4167, lon: 31.5667, type: 'city', governorate: 'Sharqia' },
  { name: 'Faqous', nameAr: 'فاقوس', lat: 30.7333, lon: 31.8000, type: 'city', governorate: 'Sharqia' },
  { name: 'Abu Hammad', nameAr: 'أبو حماد', lat: 30.5500, lon: 31.7167, type: 'town', governorate: 'Sharqia' },
  { name: 'Mashtul Al Souq', nameAr: 'مشتول السوق', lat: 30.9500, lon: 31.6333, type: 'town', governorate: 'Sharqia' },
  { name: 'Al Qanayat', nameAr: 'القنايات', lat: 30.8667, lon: 31.5833, type: 'town', governorate: 'Sharqia' },
  { name: 'Abu Kabir', nameAr: 'أبو كبير', lat: 30.7167, lon: 31.6667, type: 'town', governorate: 'Sharqia' },
  { name: 'Diarb Negm', nameAr: 'ديرب نجم', lat: 30.8167, lon: 31.5167, type: 'town', governorate: 'Sharqia' },
  { name: 'Kafr Saqr', nameAr: 'كفر صقر', lat: 30.7933, lon: 31.6267, type: 'town', governorate: 'Sharqia' },
  { name: 'Awlad Saqr', nameAr: 'أولاد صقر', lat: 30.8167, lon: 31.4667, type: 'town', governorate: 'Sharqia' },
  { name: 'Hihya', nameAr: 'ههيا', lat: 30.6667, lon: 31.5000, type: 'town', governorate: 'Sharqia' },
  { name: 'Al Husayniya', nameAr: 'الحسينية', lat: 30.8667, lon: 32.0500, type: 'town', governorate: 'Sharqia' },
  { name: 'Al Ibrahimiya', nameAr: 'الإبراهيمية', lat: 30.7667, lon: 31.5333, type: 'town', governorate: 'Sharqia' },

  // محافظة الإسماعيلية
  { name: 'Ismailia', nameAr: 'الإسماعيلية', lat: 30.5903, lon: 32.2722, type: 'governorate' },
  { name: 'Fayed', nameAr: 'فايد', lat: 30.3167, lon: 32.3000, type: 'town', governorate: 'Ismailia' },
  { name: 'Abu Suwair', nameAr: 'أبو صوير', lat: 30.5833, lon: 32.1333, type: 'town', governorate: 'Ismailia' },
  { name: 'Qantara Sharq', nameAr: 'القنطرة شرق', lat: 30.8333, lon: 32.3500, type: 'town', governorate: 'Ismailia' },
  { name: 'Qantara Gharb', nameAr: 'القنطرة غرب', lat: 30.8500, lon: 32.3000, type: 'town', governorate: 'Ismailia' },

  // محافظة بورسعيد
  { name: 'Port Said', nameAr: 'بورسعيد', lat: 31.2653, lon: 32.3019, type: 'governorate' },
  { name: 'Port Fouad', nameAr: 'بورفؤاد', lat: 31.2500, lon: 32.3167, type: 'city', governorate: 'Port Said' },

  // محافظة السويس
  { name: 'Suez', nameAr: 'السويس', lat: 29.9668, lon: 32.5498, type: 'governorate' },
  { name: 'Ain Sokhna', nameAr: 'العين السخنة', lat: 29.6000, lon: 32.3500, type: 'town', governorate: 'Suez' },
  { name: 'Ataqah', nameAr: 'عتاقة', lat: 29.9833, lon: 32.5333, type: 'town', governorate: 'Suez' },

  // محافظة شمال سيناء
  { name: 'North Sinai', nameAr: 'شمال سيناء', lat: 31.1167, lon: 33.8000, type: 'governorate' },
  { name: 'Arish', nameAr: 'العريش', lat: 31.1167, lon: 33.8000, type: 'city', governorate: 'North Sinai' },
  { name: 'Sheikh Zuweid', nameAr: 'الشيخ زويد', lat: 31.2000, lon: 34.1333, type: 'town', governorate: 'North Sinai' },
  { name: 'Rafah', nameAr: 'رفح', lat: 31.2833, lon: 34.2500, type: 'town', governorate: 'North Sinai' },
  { name: 'Bir al-Abed', nameAr: 'بئر العبد', lat: 31.0167, lon: 33.2500, type: 'town', governorate: 'North Sinai' },

  // محافظة جنوب سيناء
  { name: 'South Sinai', nameAr: 'جنوب سيناء', lat: 28.9667, lon: 33.6167, type: 'governorate' },
  { name: 'Sharm El Sheikh', nameAr: 'شرم الشيخ', lat: 27.9158, lon: 34.3300, type: 'city', governorate: 'South Sinai' },
  { name: 'Dahab', nameAr: 'دهب', lat: 28.5000, lon: 34.5167, type: 'town', governorate: 'South Sinai' },
  { name: 'Nuweiba', nameAr: 'نويبع', lat: 29.0333, lon: 34.6500, type: 'town', governorate: 'South Sinai' },
  { name: 'Taba', nameAr: 'طابا', lat: 29.4903, lon: 34.8906, type: 'town', governorate: 'South Sinai' },
  { name: 'Saint Catherine', nameAr: 'سانت كاترين', lat: 28.5500, lon: 33.9500, type: 'town', governorate: 'South Sinai' },
  { name: 'Ras Sidr', nameAr: 'رأس سدر', lat: 29.5833, lon: 32.7167, type: 'town', governorate: 'South Sinai' },
  { name: 'Abu Rudeis', nameAr: 'أبو رديس', lat: 29.2667, lon: 33.1500, type: 'town', governorate: 'South Sinai' },
  { name: 'Abu Zenima', nameAr: 'أبو زنيمة', lat: 29.0500, lon: 33.1167, type: 'town', governorate: 'South Sinai' },
  { name: 'Tor', nameAr: 'الطور', lat: 28.2500, lon: 33.6167, type: 'town', governorate: 'South Sinai' },

  // محافظة البحر الأحمر
  { name: 'Red Sea', nameAr: 'البحر الأحمر', lat: 26.1000, lon: 34.2667, type: 'governorate' },
  { name: 'Hurghada', nameAr: 'الغردقة', lat: 27.2579, lon: 33.8116, type: 'city', governorate: 'Red Sea' },
  { name: 'Safaga', nameAr: 'سفاجا', lat: 26.7333, lon: 33.9333, type: 'city', governorate: 'Red Sea' },
  { name: 'El Quseir', nameAr: 'القصير', lat: 26.1000, lon: 34.2833, type: 'town', governorate: 'Red Sea' },
  { name: 'Marsa Alam', nameAr: 'مرسى علم', lat: 25.0667, lon: 34.8833, type: 'town', governorate: 'Red Sea' },
  { name: 'Ras Gharib', nameAr: 'رأس غارب', lat: 28.3500, lon: 33.0833, type: 'town', governorate: 'Red Sea' },

  // محافظة مطروح
  { name: 'Matrouh', nameAr: 'مطروح', lat: 31.3543, lon: 27.2373, type: 'governorate' },
  { name: 'Marsa Matrouh', nameAr: 'مرسى مطروح', lat: 31.3543, lon: 27.2373, type: 'city', governorate: 'Matrouh' },
  { name: 'El Alamein', nameAr: 'العلمين', lat: 30.8333, lon: 28.9500, type: 'town', governorate: 'Matrouh' },
  { name: 'Sidi Barrani', nameAr: 'سيدي براني', lat: 31.6167, lon: 25.9167, type: 'town', governorate: 'Matrouh' },
  { name: 'Salloum', nameAr: 'السلوم', lat: 31.5667, lon: 25.1500, type: 'town', governorate: 'Matrouh' },
  { name: 'Siwa', nameAr: 'سيوة', lat: 29.2000, lon: 25.5167, type: 'town', governorate: 'Matrouh' },
  { name: 'Dabaa', nameAr: 'الضبعة', lat: 31.0333, lon: 28.4500, type: 'town', governorate: 'Matrouh' },

  // محافظة الوادي الجديد
  { name: 'New Valley', nameAr: 'الوادي الجديد', lat: 25.4500, lon: 28.9833, type: 'governorate' },
  { name: 'Kharga', nameAr: 'الخارجة', lat: 25.4500, lon: 30.5500, type: 'city', governorate: 'New Valley' },
  { name: 'Dakhla', nameAr: 'الداخلة', lat: 25.6667, lon: 29.0000, type: 'town', governorate: 'New Valley' },
  { name: 'Farafra', nameAr: 'الفرافرة', lat: 27.0500, lon: 27.9667, type: 'town', governorate: 'New Valley' },
  { name: 'Baris', nameAr: 'باريس', lat: 25.0667, lon: 30.3000, type: 'town', governorate: 'New Valley' },
  { name: 'Balat', nameAr: 'بلاط', lat: 25.5000, lon: 28.9667, type: 'village', governorate: 'New Valley' },

  // محافظة البحيرة
  { name: 'Beheira', nameAr: 'البحيرة', lat: 30.8481, lon: 30.3436, type: 'governorate' },
  { name: 'Damanhour', nameAr: 'دمنهور', lat: 31.0341, lon: 30.4682, type: 'city', governorate: 'Beheira' },
  { name: 'Kafr El Dawwar', nameAr: 'كفر الدوار', lat: 31.1333, lon: 30.1333, type: 'city', governorate: 'Beheira' },
  { name: 'Rosetta', nameAr: 'رشيد', lat: 31.4000, lon: 30.4167, type: 'city', governorate: 'Beheira' },
  { name: 'Idku', nameAr: 'إدكو', lat: 31.3000, lon: 30.3000, type: 'town', governorate: 'Beheira' },
  { name: 'Kom Hamada', nameAr: 'كوم حمادة', lat: 30.7500, lon: 30.7167, type: 'town', governorate: 'Beheira' },
  { name: 'Abu Hummus', nameAr: 'أبو حمص', lat: 30.9333, lon: 30.6167, type: 'town', governorate: 'Beheira' },
  { name: 'Rahmaniya', nameAr: 'الرحمانية', lat: 31.0500, lon: 30.3167, type: 'town', governorate: 'Beheira' },
  { name: 'Etay El Barud', nameAr: 'إيتاي البارود', lat: 30.9167, lon: 30.5833, type: 'town', governorate: 'Beheira' },
  { name: 'Hosh Issa', nameAr: 'حوش عيسى', lat: 31.0000, lon: 30.8833, type: 'town', governorate: 'Beheira' },
  { name: 'Shubrakhit', nameAr: 'شبراخيت', lat: 31.1000, lon: 30.4833, type: 'town', governorate: 'Beheira' },
  { name: 'Delengat', nameAr: 'الدلنجات', lat: 30.8167, lon: 30.5333, type: 'town', governorate: 'Beheira' },
  { name: 'Mahmudiyah', nameAr: 'المحمودية', lat: 31.2833, lon: 30.4333, type: 'town', governorate: 'Beheira' },
];

// دالة للحصول على المواقع حسب المحافظة
export function getLocationsByGovernorate(governorate: string): EgyptLocation[] {
  return EGYPT_LOCATIONS.filter(loc => loc.governorate === governorate);
}

// دالة للحصول على جميع المحافظات
export function getGovernوrates(): EgyptLocation[] {
  return EGYPT_LOCATIONS.filter(loc => loc.type === 'governorate');
}

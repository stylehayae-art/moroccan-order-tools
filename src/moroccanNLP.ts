import { ExtractedOrderData, formatMoroccanPhone } from './moroccoData';

export interface CityMatch {
  city: string;
  matchedName: string;
  startIndex: number;
}

export const KNOWN_CITIES: { key: string; ar: string }[] = [
  { key: 'أزمور', ar: 'أزمور' },
  { key: 'azemmour', ar: 'أزمور' },
  { key: 'الوليدية', ar: 'الوليدية' },
  { key: 'oualidia', ar: 'الوليدية' },
  { key: 'زاكورة', ar: 'زاكورة' },
  { key: 'zagora', ar: 'زاكورة' },
  { key: 'آسفي', ar: 'آسفي' },
  { key: 'أسفي', ar: 'آسفي' },
  { key: 'safi', ar: 'آسفي' },
  { key: 'سلا', ar: 'سلا' },
  { key: 'salé', ar: 'سلا' },
  { key: 'sale', ar: 'سلا' },
  { key: 'أكادير', ar: 'أكادير' },
  { key: 'agadir', ar: 'أكادير' },
  { key: 'الدار البيضاء', ar: 'الدار البيضاء' },
  { key: 'كازا', ar: 'الدار البيضاء' },
  { key: 'casablanca', ar: 'الدار البيضاء' },
  { key: 'مراكش', ar: 'مراكش' },
  { key: 'marrakech', ar: 'مراكش' },
  { key: 'طنجة', ar: 'طنجة' },
  { key: 'tanger', ar: 'طنجة' },
  { key: 'الرباط', ar: 'الرباط' },
  { key: 'rabat', ar: 'الرباط' },
  { key: 'فاس', ar: 'فاس' },
  { key: 'fez', ar: 'فاس' },
  { key: 'fes', ar: 'فاس' },
  { key: 'مكناس', ar: 'مكناس' },
  { key: 'meknes', ar: 'مكناس' },
  { key: 'وجدة', ar: 'وجدة' },
  { key: 'oujda', ar: 'وجدة' },
  { key: 'القنيطرة', ar: 'القنيطرة' },
  { key: 'kenitra', ar: 'القنيطرة' },
  { key: 'تطوان', ar: 'تطوان' },
  { key: 'tetouan', ar: 'تطوان' },
  { key: 'تمارة', ar: 'تمارة' },
  { key: 'temara', ar: 'تمارة' },
  { key: 'الجديدة', ar: 'الجديدة' },
  { key: 'eljadida', ar: 'الجديدة' },
  { key: 'المحمدية', ar: 'المحمدية' },
  { key: 'mohammedia', ar: 'المحمدية' },
  { key: 'بني ملال', ar: 'بني ملال' },
  { key: 'خريبكة', ar: 'خريبكة' },
  { key: 'الناظور', ar: 'الناظور' },
  { key: 'تازة', ar: 'تازة' },
  { key: 'سطات', ar: 'سطات' },
  { key: 'بركان', ar: 'بركان' },
  { key: 'العرائش', ar: 'العرائش' },
  { key: 'كلميم', ar: 'كلميم' },
  { key: 'الصويرة', ar: 'الصويرة' },
  { key: 'الرشيدية', ar: 'الرشيدية' },
  { key: 'ورزازات', ar: 'ورزازات' },
  { key: 'تارودانت', ar: 'تارودانت' },
  { key: 'الداخلة', ar: 'الداخلة' },
  { key: 'العيون', ar: 'العيون' },
  { key: 'تيزنيت', ar: 'تيزنيت' },
  { key: 'بيوكرى', ar: 'بيوكرى' },
  { key: 'برشيد', ar: 'برشيد' },
  { key: 'بوسكورة', ar: 'بوسكورة' },
  { key: 'سيدي قاسم', ar: 'سيدي قاسم' },
  { key: 'سيدي سليمان', ar: 'سيدي سليمان' }
];

export const PRODUCT_KEYWORDS = [
  'نقاب ماليزي',
  'النقاب طرحة',
  'نقاب طرحة',
  'مشد النقاب',
  'نقاب كويتي',
  'نقاب سعودي',
  'نقاب كلوش',
  'نقاب فرنسي',
  'نقاب إسلامي',
  'نقاب',
  'خمار ماليزي',
  'خمار',
  'طرحة',
  'شال',
  'جلابة',
  'قفطان',
  'عباية',
  'بيجامة'
];

export const COLOR_KEYWORDS = [
  'كري فونصي', 'ماغو فونصي', 'مارو فونصي', 'بلوغوا', 'بلومارين', 'غوز بلاش',
  'بيج', 'باج', 'beige', 'نواغ', 'noir', 'كحل', 'الأسود', 'أسود', 'أبيض', 'بيض',
  'أزرق', 'أخضر', 'أصفر', 'أحمر', 'وردي', 'غوز', 'مارو', 'مارون', 'marron',
  'كري', 'gris', 'رمادي', 'عسلي', 'بني', 'قهوي', 'كرونة', 'كروونة', 'courona',
  'زيتي', 'طوب', 'سومو', 'موف', 'بنفسجي'
];

const ADDRESS_LANDMARKS = [
  'سطاسيون', 'محطة', 'بومبة', 'شارع', 'حي', 'زنقة', 'دوار', 'سونطر',
  'centre', 'قرب', 'مسجد', 'جامع', 'حمام', 'أمزرو', 'لعكارطة', 'إقليم',
  'عمارة', 'إقامة', 'درب', 'قرية', 'جماعة', 'طريق', 'سوق', 'مدرسة',
  'صيدلية', 'حديقة', 'واد', 'الواد'
];

export function extractMoroccanOrderNLP(text: string): ExtractedOrderData {
  if (!text || !text.trim()) {
    return { confidenceScore: 0 };
  }

  const result: ExtractedOrderData = { confidenceScore: 0 };
  let identifiedCount = 0;

  // Split into pipe or newline segments
  const rawSegments = text
    .split(/[\r\n|]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  // 1. Phone Extraction (Preserve Moroccan phone formatting)
  const phonePattern = /(?:\+?212|00212|0)[5-7](?:[\s.-]?\d{2}){4}|\b0[5-7]\d{8}\b|\b0[5-7]\d{2}-\d{6}\b|\b0[5-7]\d{3}-\d{5}\b/i;
  const phoneMatch = text.match(phonePattern);
  if (phoneMatch) {
    result.phone = phoneMatch[0].trim();
    identifiedCount++;
  }

  // 2. Additional Products (+ product or مع product)
  const plusRegex = /\+\s*([^|\n]+)/;
  const plusMatch = text.match(plusRegex);
  if (plusMatch && plusMatch[1]) {
    result.additionalProducts = plusMatch[1].trim();
    identifiedCount++;
  }

  // 3. Price Extraction (handles 130 درهماً, 130 درهم, 390 درهم, 220 درهم, 143dh, 305dhdh, etc.)
  const explicitPriceRegex = /(?:^|\s|[:=])(\d{2,4})\s*(?:dh|dhdh|dhs|درهماً|درهمًا|درهما|درهم|ريال|mad)/i;
  const priceMatch = text.match(explicitPriceRegex);
  
  if (priceMatch && priceMatch[1]) {
    const val = parseInt(priceMatch[1], 10);
    if (!isNaN(val) && val > 0 && (!result.phone || !result.phone.includes(priceMatch[1]))) {
      result.orderPrice = val;
      identifiedCount++;
    }
  } else {
    // Check if any segment is purely a number or number + currency
    for (let i = rawSegments.length - 1; i >= 0; i--) {
      const seg = rawSegments[i].trim();
      const numMatch = seg.match(/^(\d{2,4})\s*(?:dh|درهم|درهما|درهماً)?$/i);
      if (numMatch && numMatch[1]) {
        const val = parseInt(numMatch[1], 10);
        if (!isNaN(val) && val >= 50 && val <= 5000) {
          result.orderPrice = val;
          identifiedCount++;
          break;
        }
      }
    }
  }

  // 4. City Extraction
  let citySegmentIndex = -1;
  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    const segLower = seg.toLowerCase();
    
    // Check city
    for (const c of KNOWN_CITIES) {
      // Exact match or includes city
      if (segLower === c.key || segLower.includes(c.key)) {
        result.city = c.ar;
        citySegmentIndex = i;
        identifiedCount++;

        // If the segment has extra text beyond the city (e.g. "لعكارطة، إقليم آسفي")
        const remainder = seg
          .replace(new RegExp(c.key, 'gi'), '')
          .replace(/إقليم/g, '')
          .replace(/،/g, '')
          .trim();
        if (remainder && remainder.length > 2) {
          result.detailedAddress = seg;
        }
        break;
      }
    }
    if (result.city) break;
  }

  // 5. Customer Name extraction
  // Usually segment 0 if not phone/city/price/product/color
  let nameSegmentIndex = -1;
  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    if (phoneMatch && seg === phoneMatch[0]) continue;
    if (result.phone && seg.includes(result.phone)) {
      // e.g. "Mounir erraguab 0700534549"
      const clean = seg.replace(result.phone, '').trim();
      if (clean.length >= 2) {
        result.customerName = clean;
        nameSegmentIndex = i;
        identifiedCount++;
        break;
      }
    }

    if (
      !seg.match(/(?:dh|درهم|\+|\b\d{5,}\b)/i) &&
      !KNOWN_CITIES.some((c) => seg.toLowerCase().includes(c.key)) &&
      !PRODUCT_KEYWORDS.some((pk) => seg.includes(pk)) &&
      !COLOR_KEYWORDS.some((ck) => seg.includes(ck)) &&
      !ADDRESS_LANDMARKS.some((lm) => seg.includes(lm)) &&
      seg.split(/\s+/).length <= 4 &&
      seg.length >= 2
    ) {
      result.customerName = seg;
      nameSegmentIndex = i;
      identifiedCount++;
      break;
    }
  }

  // 6. Product Name
  let productSegmentIndex = -1;
  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    if (i === nameSegmentIndex || i === citySegmentIndex) continue;
    if (seg.startsWith('+')) continue;

    for (const pk of PRODUCT_KEYWORDS) {
      if (seg.includes(pk)) {
        // Prefer exact or clean product name
        result.productName = pk;
        productSegmentIndex = i;
        identifiedCount++;
        break;
      }
    }
    if (result.productName) break;
  }

  // 7. Colors & Quantities Breakdown
  let colorSegmentIndex = -1;
  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    if (i === nameSegmentIndex || i === citySegmentIndex) continue;
    if (result.productName && seg === result.productName) continue;
    if (priceMatch && seg.includes(priceMatch[0])) continue;

    const segLower = seg.toLowerCase();
    const hasColor = COLOR_KEYWORDS.some((ck) => segLower.includes(ck));
    
    // Check if it's a multi-quantity colors line (e.g. "2 بيج، واحد أسود، واحد قهوي، واحد كرونة" or "ماغو فونصي، أسود")
    if (hasColor) {
      // Strip any trailing price attached to color
      const cleanColor = seg.replace(/(\d{2,4})\s*(?:dh|dhdh|dhs|درهم|درهماً)?/gi, '').trim();
      if (cleanColor) {
        result.colors = cleanColor;
        colorSegmentIndex = i;
        identifiedCount++;
        break;
      }
    }
  }

  // 8. Detailed Address & Landmark Detection
  // Examples: "سطاسيون أفريقيا", "شارع بن هيتم الواد قرب مسجد حاج عمر", "حي منى قرب حمام منى", "سونطر", "أمزرو", "لعكارطة، إقليم آسفي"
  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    if (i === nameSegmentIndex) continue;
    if (i === productSegmentIndex) continue;
    if (i === colorSegmentIndex) continue;
    if (phoneMatch && (seg === phoneMatch[0] || seg.replace(/\s+/g, '') === phoneMatch[0].replace(/\s+/g, ''))) continue;
    if (priceMatch && (seg === priceMatch[0] || seg.replace(/\s+/g, '') === priceMatch[0].replace(/\s+/g, ''))) continue;
    if (result.city && seg === result.city) continue;
    if (seg.startsWith('+')) continue;

    // Check if contains landmark or address keywords
    const isLandmark = ADDRESS_LANDMARKS.some((lm) => seg.includes(lm));
    
    // Or if this segment is right after the city segment and not recognized as anything else
    const isAdjacentToCity = citySegmentIndex !== -1 && Math.abs(i - citySegmentIndex) === 1;

    if (isLandmark || isAdjacentToCity) {
      if (!result.detailedAddress || isLandmark) {
        result.detailedAddress = seg;
        identifiedCount++;
      }
    }
  }

  // 9. Delivery Notes & Instructions
  for (let i = 0; i < rawSegments.length; i++) {
    const seg = rawSegments[i];
    if (i === nameSegmentIndex || i === productSegmentIndex || i === colorSegmentIndex) continue;
    if (result.detailedAddress && seg === result.detailedAddress) continue;
    if (result.city && seg === result.city) continue;
    if (phoneMatch && seg.includes(phoneMatch[0])) continue;
    if (priceMatch && seg.includes(priceMatch[0])) continue;

    if (
      seg.includes('دوزها') ||
      seg.includes('عند') ||
      seg.includes('توصيل') ||
      seg.includes('livraison') ||
      seg.includes('اتصل') ||
      seg.includes('ملاحظة') ||
      seg.includes('قبل')
    ) {
      result.notes = seg;
      identifiedCount++;
      break;
    }
  }

  // Default notes to detailedAddress if no special delivery note was given
  if (!result.notes && result.detailedAddress) {
    result.notes = result.detailedAddress;
  }

  result.confidenceScore = identifiedCount;
  return result;
}

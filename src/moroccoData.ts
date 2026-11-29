export const MOROCCAN_CITIES = [
  'الدار البيضاء',
  'الرباط',
  'مراكش',
  'طنجة',
  'فاس',
  'مكناس',
  'أكادير',
  'وجدة',
  'القنيطرة',
  'تطوان',
  'تمارة',
  'سلا',
  'آسفي',
  'أزمور',
  'الوليدية',
  'زاكورة',
  'الجديدة',
  'المحمدية',
  'بني ملال',
  'خريبكة',
  'الناظور',
  'تازة',
  'سطات',
  'بركان',
  'العرائش',
  'كلميم',
  'الصويرة',
  'الرشيدية',
  'ورزازات',
  'تارودانت',
  'الداخلة',
  'العيون',
  'سيدي قاسم',
  'سيدي سليمان',
  'سوق الأربعاء',
  'خنيفرة',
  'أزيلال',
  'ميدلت',
  'صفرو',
  'وزان',
  'شفشاون',
  'الحسيمة',
  'تيزنيت',
  'طانطان',
  'سيدي إفني',
  'قلعة السراغنة',
  'ابن جرير',
  'برشيد',
  'بوسكورة',
  'دار بوعزة',
  'عين حرودة',
  'سيدي رحال',
  'مديونة',
  'النواصر'
];

export function formatMoroccanPhone(raw: string): {
  display: string;
  standard: string;
  whatsappUrl: string;
} {
  if (!raw) return { display: '', standard: '', whatsappUrl: '' };

  let digits = raw.replace(/[^\d+]/g, '');

  if (digits.startsWith('+212')) {
    digits = digits.substring(4);
  } else if (digits.startsWith('00212')) {
    digits = digits.substring(5);
  } else if (digits.startsWith('212')) {
    digits = digits.substring(3);
  }

  if (digits.startsWith('0')) {
    digits = digits.substring(1);
  }

  const standard = digits ? `+212${digits}` : raw;
  const whatsappUrl = digits ? `https://wa.me/212${digits}` : '';

  return {
    display: raw,
    standard,
    whatsappUrl,
  };
}

export interface ExtractedOrderData {
  customerName?: string;
  phone?: string;
  city?: string;
  detailedAddress?: string;
  productName?: string;
  colors?: string;
  additionalProducts?: string;
  orderPrice?: number;
  notes?: string;
  confidenceScore: number;
}

export function parseCustomerMessage(text: string): ExtractedOrderData {
  if (!text || !text.trim()) {
    return { confidenceScore: 0 };
  }

  const result: ExtractedOrderData = { confidenceScore: 0 };
  let identifiedFields = 0;

  // Normalize delimiters (newlines and pipes)
  const segments = text
    .split(/[\r\n|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const lines = segments;

  // Phone extraction
  const phoneRegex = /(?:\+?212|00212|0)([5-7]\d{8}|[5-7](?:[\s.-]?\d{2}){4})/g;
  const phoneMatch = text.match(phoneRegex);
  if (phoneMatch && phoneMatch.length > 0) {
    const rawPhone = phoneMatch[0].replace(/[\s.-]/g, '');
    const formatted = formatMoroccanPhone(rawPhone);
    result.phone = formatted.standard;
    identifiedFields++;
  }

  // City extraction
  const normalizedText = text.replace(/كازا/g, 'الدار البيضاء').replace(/casablanca/gi, 'الدار البيضاء');
  for (const city of MOROCCAN_CITIES) {
    const cityPattern = new RegExp(`(?:مدينة|في|f|ville|b|ب)?\\s*\\b${city}\\b`, 'i');
    if (cityPattern.test(normalizedText)) {
      result.city = city;
      identifiedFields++;
      break;
    }
  }

  for (const line of lines) {
    const cityLineMatch = line.match(/(?:المدينة|المدينه|ville)\s*[:=]\s*([^\n,.]+)/i);
    if (cityLineMatch && cityLineMatch[1]) {
      const candidate = cityLineMatch[1].trim();
      const matchedKnownCity = MOROCCAN_CITIES.find(
        (c) => candidate.includes(c) || c.includes(candidate)
      );
      result.city = matchedKnownCity || candidate;
      identifiedFields++;
      break;
    }
  }

  // Name extraction
  for (const line of lines) {
    const nameLineMatch = line.match(/(?:الاسم\s*الكامل|الاسم|الإسم|إسم|اسم|nom(?:\s*complet)?)\s*[:=]\s*([^\n,]+)/i);
    if (nameLineMatch && nameLineMatch[1]) {
      const candidate = nameLineMatch[1].trim();
      if (candidate.length >= 2 && !candidate.match(/^\d+$/) && !MOROCCAN_CITIES.includes(candidate)) {
        result.customerName = candidate;
        identifiedFields++;
        break;
      }
    }
  }

  if (!result.customerName && lines.length > 0) {
    const firstLine = lines[0];
    if (
      !firstLine.includes('السلام') &&
      !firstLine.includes('salam') &&
      !firstLine.includes('bonjour') &&
      !firstLine.includes('طلب') &&
      !firstLine.includes('commande') &&
      !firstLine.match(/\d/) &&
      firstLine.split(/\s+/).length >= 2 &&
      firstLine.split(/\s+/).length <= 4 &&
      !MOROCCAN_CITIES.includes(firstLine)
    ) {
      result.customerName = firstLine;
      identifiedFields++;
    }
  }

  // Product extraction
  for (const line of lines) {
    const prodMatch = line.match(/(?:المنتج|السلعة|السلعه|الطلب|الموديل|produit|article)\s*[:=]\s*([^\n,]+)/i);
    if (prodMatch && prodMatch[1]) {
      const candidate = prodMatch[1].trim();
      if (candidate.length >= 2) {
        result.productName = candidate;
        identifiedFields++;
        break;
      }
    }
  }

  // Price extraction with typo support (e.g. 305dhdh, 143dh, 130dh)
  const priceRegex = /(?:الثمن|السعر|prix|price)?\s*[:=]?\s*(\d{2,4})\s*(?:درهم|dhdh|dhs|dh|mad)\b/i;
  const priceMatch = text.match(priceRegex);
  if (priceMatch && priceMatch[1]) {
    const parsedPrice = parseInt(priceMatch[1], 10);
    if (!isNaN(parsedPrice) && parsedPrice > 0) {
      result.orderPrice = parsedPrice;
      identifiedFields++;
    }
  }

  // Check additional products with +
  const plusMatch = text.match(/\+\s*([^|\n]+)/);
  if (plusMatch && plusMatch[1]) {
    result.additionalProducts = plusMatch[1].trim();
  }

  // Notes / Address extraction
  const addressLines: string[] = [];
  for (const seg of segments) {
    const addrMatch = seg.match(/(?:العنوان|adresse)\s*[:=]\s*([^\n]+)/i);
    if (addrMatch && addrMatch[1]) {
      addressLines.push(addrMatch[1].trim());
    } else if (
      /(?:زنقة|شارع|درب|حي|عمارة|قرب|rue|avenue|quartier|residence|دوار|إقليم)\b/i.test(seg) &&
      !seg.includes(result.customerName || '___')
    ) {
      addressLines.push(seg);
    }
  }

  if (addressLines.length > 0) {
    result.detailedAddress = addressLines.join(' - ');
    result.notes = addressLines.join(' - ');
  }

  result.confidenceScore = identifiedFields;
  return result;
}


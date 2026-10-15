import ru1 from '../assets/images/frame1.png';
import ru2 from '../assets/images/frame2.png';
import ru3 from '../assets/images/frame3.png';
import ru4 from '../assets/images/frame4.png';
import ru5 from '../assets/images/frame5.png';
import en1 from '../assets/images/banners/en/frame1.png';
import en2 from '../assets/images/banners/en/frame2.png';
import en3 from '../assets/images/banners/en/frame3.png';
import en4 from '../assets/images/banners/en/frame4.png';
import en5 from '../assets/images/banners/en/frame5.png';

const russianBanners = [ru1, ru2, ru3, ru4, ru5];
const englishBanners = [en1, en2, en3, en4, en5];

export function getBannersForLanguage(language) {

  return language === 'en' ? englishBanners : russianBanners;
}

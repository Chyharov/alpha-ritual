import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';

const siteUrl = 'https://alpharitual.com.ua';
const defaultImage = `${siteUrl}/logo192.svg`;

const pageMeta = {
  '/': {
    title: 'Ритуальні послуги Київ | Поховання, вінки, труни, катафалк',
    description:
      'Ритуальні послуги в Києві: організація поховання та кремації, ритуальний транспорт, вінки, труни, катафалки та допомога цілодобово.',
  },
  '/wreaths': {
    title: 'Вінки у Києві | Живі та штучні ритуальні вінки',
    description:
      'Великий вибір живих та штучних ритуальних вінків у Києві. Композиції на поховання з доставкою та професійною консультацією.',
  },
  '/coffins': {
    title: 'Труни у Києві | Економ, стандарт і елітні труни',
    description:
      'Труни у Києві: економ, стандартні та елітні моделі. Допомога в підборі та організація доставки для поховання.',
  },
  '/crosses': {
    title: 'Ритуальні хрести у Києві | Похоронні хрести',
    description:
      'Ритуальні хрести для поховання у Києві. Деревʼяні та металеві моделі з консультацією та доставкою.',
  },
  '/covered': {
    title: 'Ритуальні покриття у Києві | Покривала для трун',
    description:
      'Ритуальні покриття та покривала для трун у Києві. Добір елементів для організації поховання.',
  },
  '/otherattributes': {
    title: 'Ритуальні атрибути у Києві | Інші похоронні товари',
    description:
      'Ритуальні атрибути та похоронні товари у Києві: підбір необхідного для організації церемонії прощання.',
  },
  '/artificialwreaths': {
    title: 'Штучні вінки у Києві | Ритуальні вінки',
    description:
      'Замовлення штучних ритуальних вінків у Києві. Різні розміри, комплектації та варіанти оформлення з доставкою.',
  },
  '/freshflowerswreath': {
    title: 'Вінки із живих квітів у Києві | Доставка',
    description:
      'Ритуальні вінки із живих квітів у Києві: яскраві та стримані композиції, срочне виготовлення та доставка.',
  },
  '/funeralvases': {
    title: 'Ритуальні вази у Києві | Похоронні вази',
    description:
      'Ритуальні вази у Києві для квітів і вшанування памʼяті. Підбір комплектації для поховання.',
  },
  '/decorations': {
    title: 'Ритуальне оформлення у Києві | Прикраси для поховання',
    description:
      'Ритуальне оформлення та прикраси для поховання у Києві: допомога в доборі елементів церемонії.',
  },
  '/funeralportrait': {
    title: 'Похоронні портрети у Києві | Виготовлення',
    description:
      'Виготовлення похоронних портретів у Києві. Обробка фото та оформлення для церемонії прощання.',
  },
  '/funeralset': {
    title: 'Ритуальний набір у Києві | Товари для поховання',
    description:
      'Ритуальні набори та похоронні товари у Києві. Комплектація необхідними атрибутами для поховання.',
  },
  '/ritualgoods': {
    title: 'Ритуальні товари у Києві | Похоронні аксесуари',
    description:
      'Ритуальні товари та похоронні аксесуари у Києві: труни, вінки, хрести, атрибути та інші необхідні елементи.',
  },
  '/additionalservices': {
    title: 'Додаткові ритуальні послуги у Києві',
    description:
      'Додаткові ритуальні послуги в Києві: допомога в організації поховання, оформленні та супроводі ритуальної церемонії.',
  },
  '/ritualtransport': {
    title: 'Ритуальний транспорт у Києві | Катафалк',
    description:
      'Замовлення ритуального транспорту в Києві: катафалки та супровідні автомобілі для поховання.',
  },
  '/ritualservices': {
    title: 'Організація поховання у Києві | Ритуальна служба',
    description:
      'Повна організація поховання у Києві: консультація цілодобово, ритуальний транспорт, труни, вінки та супровід.',
  },
  '/about': {
    title: 'Про похоронний дім Альфа-Ритуал у Києві',
    description:
      'Дізнайтесь про похоронний дім Альфа-Ритуал: досвід, ритуальні послуги та допомогу родинам у Києві.',
  },
  '/freshflowerswreathgallery': {
    title: 'Галерея вінків із живих квітів | Альфа-Ритуал',
    description:
      'Галерея ритуальних вінків із живих квітів у Києві. Приклади оформлення та доступні композиції.',
  },
  '/artificialwreathgallery': {
    title: 'Галерея штучних вінків | Альфа-Ритуал',
    description:
      'Галерея штучних ритуальних вінків у Києві. Оберіть стиль та композицію для поховання.',
  },
  '/funeralvasesgallery': {
    title: 'Галерея ритуальних ваз | Альфа-Ритуал',
    description:
      'Приклади ритуальних ваз і квіткових оформлень для поховання у Києві.',
  },
  '/freshflowersgallery': {
    title: 'Галерея живих квіткових композицій',
    description:
      'Галерея ритуальних композицій із живих квітів для поховання у Києві.',
  },
  '/artificialwreathsgallery': {
    title: 'Галерея штучних ритуальних вінків',
    description:
      'Приклади штучних ритуальних вінків і комплектацій для поховання у Києві.',
  },
  '/elitecoffins': {
    title: 'Елітні труни у Києві | Альфа-Ритуал',
    description:
      'Елітні труни у Києві: моделі преміум-класу та професійна консультація перед похованням.',
  },
  '/standartcoffins': {
    title: 'Стандартні труни у Києві | Альфа-Ритуал',
    description:
      'Стандартні труни у Києві для організації поховання. Підбір моделі та комплектуючих.',
  },
  '/economcoffins': {
    title: 'Економ труни у Києві | Альфа-Ритуал',
    description:
      'Доступні труни економ-класу у Києві. Допомога в підборі та організації поховання.',
  },
  '/funeralsetgallery': {
    title: 'Галерея ритуальних наборів | Альфа-Ритуал',
    description:
      'Галерея ритуальних наборів та похоронних атрибутів у Києві.',
  },
  '/crossesgallery': {
    title: 'Галерея ритуальних хрестів | Альфа-Ритуал',
    description:
      'Галерея похоронних хрестів у Києві: деревʼяні та металеві моделі.',
  },
};

const setMetaTag = (attribute, key, content) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

const setLinkTag = (rel, href) => {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    document.head.appendChild(element);
  }

  element.setAttribute('href', href);
};

export const Seo = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const normalizedPath = pathname.replace(/\/+$/, '') || '/';
    const meta = pageMeta[normalizedPath] || pageMeta['/'];
    const canonicalUrl =
      normalizedPath === '/' ? `${siteUrl}/` : `${siteUrl}${normalizedPath}`;

    document.title = `${meta.title} | Альфа-Ритуал`;

    setMetaTag('name', 'description', meta.description);
    setMetaTag(
      'name',
      'robots',
      'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1'
    );
    setMetaTag('property', 'og:title', `${meta.title} | Альфа-Ритуал`);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', defaultImage);
    setMetaTag('property', 'og:locale', 'uk_UA');
    setMetaTag('property', 'og:site_name', 'Альфа-Ритуал');
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', `${meta.title} | Альфа-Ритуал`);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', defaultImage);

    setLinkTag('canonical', canonicalUrl);
  }, [pathname]);

  return null;
};

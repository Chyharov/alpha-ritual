import Header from '../../components/Header/Header'
import SectionFullAdditionalServices from '../../components/SectionFullAdditionalServices/SectionFullAdditionalServices';
import SectionTitleForPage from '../../components/SectionTitleForPage/SectionTitleForPage';
import Footer from '../../components/Footer/Footer';
import backgroundImgMobile from '../../images/additionalServices/backgroundAdditionalServicesMob.jpg'
import backgroundImgTablet from 'images/coffins/coffinsBackgroundTablet.png';
import backgroundImgDesktop from 'images/coffins/coffinsBackgroundDesktopUpdate.png';

const titleProps = {
  prevTitle: 'Головна',
  prevLink: '/',
  backgroundImgMobile: backgroundImgMobile,
    backgroundImgTablet: backgroundImgTablet,
  backgroundImgDesktop: backgroundImgDesktop,
  title: 'Додаткові послуги',
  description:
    'Поховальний дім «Альфа» – це власне виробництво ритуальних трун, які виготовляються із якісної міцної деревини з використанням декоративних оббивних тканин вітчизняного та європейського виробництва. Ми не спекулюємо на горі, тому ціни на всі наші труни, включаючи бюджетні варіанти та елітні двокришкові саркофаги, одні з найдоступніших у Києві.',
  titleTritd: 'Від економ-класу до елітних саркофагів із дорогих порід дерева.',
  descriptionSecond:
    'Труна – це обов’язковий ритуальний атрибут поховання в більшості культур та релігій світу. На відміну від ісламу, де прийнято надавати тіло землі в тканинах та багатих килимах, або індуїзму, де покійного кремують у поховальному савані, у християнстві померлих ховають у дерев’яних трунах із багатим декоративним оздобленням. Урочисті шати покійного, атласні, оксамитові та шовкові тканини внутрішньої та зовнішньої оббивки – все це символ останніх почестей, наданих покійному в його останньому шляху.',
};

const AdditionalServicesPage = () => {
  return (
    <>  
      <Header />
        <main>
          <SectionTitleForPage {...titleProps} />
          <SectionFullAdditionalServices />    
        </main>
      <Footer />
    </>
  );
};

export default AdditionalServicesPage;

import Header from 'components/Header/Header';
import SectionTitleForPage from 'components/SectionTitleForPage/SectionTitleForPage';
import SectionTitleForPageTablet from 'components/SectionTitleForPageTablet/SectionTitleForPageTablet';
import SectionTitleForMainPageDesktop from 'components/SectionTitleForMainPageDesktop/SectionTitleForMainPageDesktop';
import backgroundImgMobile from 'images/wreaths/WreathsBackgroundMob.jpg';
import backgroundImgTablet from 'images/wreaths/WreathsBackgroundTab.png';
import backgroundImgDesktop from 'images/wreaths/WreathsBackgroundDeskUpdate.png'
import SectionWreath from 'components/SectionWreaths/SectionWreaths';
import SectionNeedHelp from 'components/SectionNeedHelp/SectionNeedHelp';
import SectionMakingFuneralWreath from 'components/SectionMakingFuneralWreath/SectionMakingFuneralWreath';
import Footer from 'components/Footer/Footer';

const titleProps = {
  title: 'Вінки',
  backgroundImgMobile: backgroundImgMobile,
  prevTitle: 'Додаткові послуги',
  backgroundImgTablet: backgroundImgTablet,
  backgroundImgDesktop: backgroundImgDesktop,
  prevLink: '/additionalservices'
};

const WreathsPage = () => {
  return (
    <>
      <Header />
        <main>
        <SectionTitleForPage {...titleProps} />
        <SectionTitleForPageTablet {...titleProps} />
        <SectionTitleForMainPageDesktop {...titleProps} />
        <SectionWreath />
        <SectionNeedHelp />
        <SectionMakingFuneralWreath />
        </main>
      <Footer />
    </>
  );
};

export default WreathsPage;

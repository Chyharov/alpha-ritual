import { useMediaQuery } from 'react-responsive';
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
  prevTitle: 'Додаткові послуги',
  backgroundImgMobile: backgroundImgMobile,
  backgroundImgTablet: backgroundImgTablet,
  backgroundImgDesktop: backgroundImgDesktop,
  prevLink: '/additionalservices'
};

const WreathsPage = () => {
  const isTablet = useMediaQuery({ minWidth: 768, maxWidth: 1359.98 });
  const isDesktop = useMediaQuery({ minWidth: 1360 });

  return (
    <>
      <Header />
        <main>
        {isDesktop ? (
          <SectionTitleForMainPageDesktop {...titleProps} />
        ) : isTablet ? (
          <SectionTitleForPageTablet {...titleProps} />
        ) : (
          <SectionTitleForPage {...titleProps} />
        )}
        <SectionWreath />
        <SectionNeedHelp />
        <SectionMakingFuneralWreath />
        </main>
      <Footer />
    </>
  );
};

export default WreathsPage;

import { Link } from 'react-router-dom';
import ButtonGetConsultation from 'components/ButtonGetConsultation/ButtonGetConsultation';
import lineBottom from '../../images/Line5.svg'
import Blur from 'components/Blur/Blur';
import line from '../../images/TitleForPage/Line6.svg';
import s from './SectionTitleForPageTablet.module.scss';

const SectionTitleForPageTablet = ({ prevTitle, title, backgroundImgTablet, prevLink }) => {
  return (
    <section className={s.SectionTitleForPageTablet}>
      <div className={s.bgimg}>
        <div className={'container ' + s.titleImg__container}>

        <div className={s.linksContainer}>
          <Link to={prevLink} className='links'>{prevTitle}</Link>
          <img className={s.titleLine} src={line} alt="line" />
          <p className='linksIsActive'>{title}</p>
        </div>

          <div className={s.title__container}>
            <h1 className={s.title}>АЛЬФА-РИТУАЛ</h1>
            <h2 className={s.description}>похоронний дім</h2>
          </div>
          
          <p className={'description ' + s.descriptionForTitle}>Похоронний дім Альфа має у своєму розпорядженні всі необхідні товари та послуги, що дозволяють проводити поховання або кремацію будь-якого рівня.</p>
        
          <div className={s.lineContainer}>
            <img className={s.lineImage} src={lineBottom} alt="line" />

            <ButtonGetConsultation />
          </div>
          
        </div>
        <img className={s.backgroundImgTablet} src={backgroundImgTablet} alt="section__image" />
      </div>
      <Blur style={{ width: '454px', height: '364px', top: '380px', left: '140px' }} />
    </section>
  );
};

export default SectionTitleForPageTablet;

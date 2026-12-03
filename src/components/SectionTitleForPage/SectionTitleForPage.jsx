import { Link } from 'react-router-dom';
import s from './SectionTitleForPage.module.scss';
import Line from '../../images/TitleForPage/Line6.svg';

const SectionTitleForPage = ({title, backgroundImgMobile, backgroundImgTablet, link, prevTitle}) => {

  return (
   <section
     style={{
       '--background-image-mobile': `url(${backgroundImgMobile})`,
       '--background-image-tablet': backgroundImgTablet ? `url(${backgroundImgTablet})` : undefined,
     }}
     className={s.sectionTitleForPage}
   >
        <div className='container'>
          <div className={s.titleContainer}>
          
            <Link to="/" className={s.linkTitleForPage}>Головна</Link>
            <img className={s.titleLine} src={Line} alt="line" />
          
            {link && prevTitle && (
              <>
                <Link to={link} className={s.linkTitleForPage}><p className={s.prevPage}>{prevTitle}</p></Link>
                <img className={s.titleLine} src={Line} alt="line" />
              </>
            )}
          
            <p className={s.descriptionTitleForPage}>{title}</p>
          
          </div>
        </div>
    </section>
  );
};

export default SectionTitleForPage;

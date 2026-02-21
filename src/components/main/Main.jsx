import scss from "./Main.module.scss";

const Main = () => {
  return (
    <div id={scss.main}>
      <div className="container">
        <div className={scss.main}>
          <img
            src="https://img.icons8.com/external-jumpicon-solid-gradient-ayub-irawan/1200/external-Shopping-Cart-market-economy-jumpicon-(solid-gradient)-jumpicon-solid-gradient-ayub-irawan-2.jpg"
            alt=""
          />
          <div className={scss.kor}>
            <h2>Корзина</h2>
          </div>
        </div>
        <div className={scss.main_img}>
          <img
            src="https://imageproxy.wolt.com/assets/682dc0797957faa8599ce9db"
            alt=""
          />
          <div className={scss.mainH}>
            <p>
              Суши — это сочетание свежей рыбы, нежного риса и тонкого <br />
              баланса вкусов, вдохновлённое японскими традициями.
            </p>
            <h4>50шт</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;

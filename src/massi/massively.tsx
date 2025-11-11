// import React from 'react';
import { useCallback, useRef, useEffect } from 'react';
import './massively.css';
import { Link, Outlet } from "react-router-dom";

function Massively() {

  useEffect(() => {
    // Прокрутка в начало страницы при загрузке
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Фиксированная шапка при скролле
    const handleScroll = () => {
      const scroll = document.querySelector(".paradigma") as HTMLElement;
      if (scroll) {
        if (window.scrollY > 10) {
          scroll.style.position = "fixed";
          scroll.style.top = "0";
          scroll.style.zIndex = "100";
        } else {
          scroll.style.position = "relative";
          scroll.style.top = "initial";
          scroll.style.zIndex = "initial";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  type SavedButtons = {
    lastbutton?: string;
    time?: string;
  };

  const saveButton = useRef<SavedButtons>({});

  const handleButtonClick = useCallback((data: SavedButtons) => {
    saveButton.current = { ...saveButton.current, ...data };
    localStorage.setItem('savebutton', JSON.stringify(saveButton.current));
    console.log(saveButton.current, 'данные сохранены');
  }, []);

  const sendLink = () => {
    const link = 'https://t.me/paradigma';
    window.open(link, '_self');
  };

  return (
    <div className="fon-img">
      <main className="massi-all">
        <div className="paradigma d-flex">
          <div className="text-paradigma">
            <span className="sp">Massively</span>
          </div>

          <div className="line-button">
            <div className="button-digma">
              <button>desktop</button>
              <button>tablet</button>
              <button>tablet(portrait)</button>
              <button>mobile</button>
            </div>
          </div>

          <div className="media-1button">
            <button>back</button>
          </div>

          <div className="local">
            <div className="local-content">
              <i
                onClick={() => {
                  sendLink();
                  handleButtonClick({
                    lastbutton: 'whatsapp',
                    time: new Date().toLocaleString(),
                  });
                }}
                className="fa-regular fa-paper-plane"
              ></i>
              <button>Download</button>
            </div>
          </div>
        </div>
        <section className="center-text-3">
          <div className="vissibli-1">
            <span className='vissibli'>This is
              Massively</span>
          </div>
          <div className="visible-2">
            <span className='visiblel'>juydfjhbjhbdf</span>
          </div>
        </section>
        <div className="container">
          <div className="link-top-line">
            <Link to="test" className="test-link">
              <button className="test-button">Показать TEST блок</button>
            </Link>
          </div>
          <div className="all-text-container">
          </div>
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Massively;

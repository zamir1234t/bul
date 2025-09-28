import React, { useState, useEffect } from "react";
import "./paradigma.css";
import Paradigma2 from "./2-para/paradigma2";

function Paradigm() {
  const [downloadCount, setDownloadCount] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Загружаем сохранённое значение при первом рендере
    const savedCount = localStorage.getItem("downloadCount");
    if (savedCount !== null) {
      console.log("Загружено из localStorage:", savedCount);
      setDownloadCount(Number(savedCount));
    }
  }, []);

  // Сохраняем значение при каждом изменении
  useEffect(() => {
    console.log("Сохраняем в localStorage:", downloadCount);
    localStorage.setItem("downloadCount", downloadCount.toString());
  }, [downloadCount]);

  // функция скачивания файла
  const dowlandfile = (URL: string) => {
    setDownloadCount((prev) => prev + 1);

    const link = document.createElement("a");
    link.href = URL;
    link.download = "paradigm-shift.zip";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  //  дефолт цвет кнопки при нажатии
  const defoltcolor = (e: React.MouseEvent<HTMLButtonElement>) => {
    const buttons = e.currentTarget.parentElement?.children;
    if (buttons) {
      for (let i = 0; i < buttons.length; i++) {
        (buttons[i] as HTMLButtonElement).style.backgroundColor = "transparent";
        (buttons[i] as HTMLButtonElement).style.color = "#fff";
        (buttons[i] as HTMLButtonElement).style.transition = "0.3s";
      }
      e.currentTarget.style.backgroundColor = "grey";
      e.currentTarget.style.color = "#000";
    }
  };
  // скурулл
  window.addEventListener("scroll", () => {
    const scroll = document.querySelector(".paradigma") as HTMLElement;
    if (window.scrollY > 10) {
      scroll.style.position = "fixed";
      scroll.style.top = "0";
      scroll.style.zIndex = "100";
    } else if (window.scrollY < 10) {
      scroll.style.position = "relative";
      scroll.style.top = "initial";
      scroll.style.zIndex = "initial";
    }
  });

  // скрулл вниз на 500px
  useEffect(() => {
    const scroll = document.querySelector(".paradigma") as HTMLElement;
    scroll.addEventListener("click", () => {
      window.scrollTo({ top: 500, behavior: "smooth" });
    });
  })




  return (
    <main>
      <div className="paradigma d-flex" >
        <div className="text-paradigma">
          <span className="sp">Paradigm Shift</span>
        </div>

        <div className="line-button">
          <div className="button-digma">
            <button onClick={defoltcolor}>desktop</button>
            <button onClick={defoltcolor}>tablet</button>
            <button onClick={defoltcolor}>tablet(portrait)</button>
            <button onClick={defoltcolor}>mobile</button>
          </div>
        </div>

        <div className="media-1button">
          <button>back</button>
        </div>

        <div className="local">
          <div className="local-content">
            <i className="fa-regular fa-paper-plane"></i>
            <button onClick={() => dowlandfile("http://localhost:5173/men")}>
              Download ({downloadCount})
            </button>
          </div>
        </div>
      </div>
      <div className="overlay">
            <h2>Paradigm Shift</h2>
            <p>
              A free responsive site template
              <br />
              designed by @ajlkn / HTML5 UP
            </p>
            <i className="fa-solid fa-down-long" onClick={() => window.scrollTo({ top: 500, behavior: "smooth" })}></i>
          </div>
      <div className="section d-flex">
        <div className="img-left">
          <div className="overlay-text">
            <h2>Paradigm Shift</h2>
            <p>
              A free responsive site template
              <br />
              designed by @ajlkn / HTML5 UP
            </p>
            <i className="fa-solid fa-down-long" onClick={() => window.scrollTo({ top: 500, behavior: "smooth" })}></i>
          </div>

          <div className="text-in-top">
            <span><strong>Magna sed nullam nisl adipiscing</strong></span>
          </div>
          <div className="text-in-top-2">
            <span><strong>Feugiat consequat tempus ultrices</strong></span>
          </div>
          <div className="text-in-top-3">
            <span><strong>Ultrices erat magna sed condimentum</strong></span>
          </div>
          <div className="text-in-top-4">
            <span><strong>Erat aliquam</strong></span>
            <span>Vehicula ultrices dolor amet ultricies et condimentum. Magna sed etiam consequat, et lorem adipiscing sed dolor sit amet, consectetur amet do eiusmod tempor incididunt ipsum suspendisse ultrices gravida.</span>
          </div>
          <div className="text-in-top-5">
            <span><strong>Lorem gravida</strong></span>
            <span>Proin aliquam facilisis ante interdum. Sed nulla amet lorem feugiat tempus aenean ornare velit lacus, ac varius sed enim lorem ullamcorper dolore. ac varius enim lorem ullamcorper dolore. Proin aliquam facilisis.</span>
          </div>
          <div className="text-in-top-6">
            <span><strong>Duis sed adpiscing veroeros amet</strong></span>
          </div>
          <div className="text-in-top-7">
            <span><strong>Get in touch</strong></span>
          </div>
          <div className="email-1">
            <span><strong>Email</strong></span>
            <a href="#">information@untitled.ext</a>
          </div>
          <div className="phone-1">
            <span><strong>Phone</strong></span>
            <a href="#">(000) 000-0000</a>
          </div>
          <div className="Address">
            <span><strong>Address</strong></span>
            <a href="#">1234 Somewhere Road #5432 Nashville, TN 00000-0000</a>
          </div>
        </div>
        <div className="image-center d-block">
          <div className="local-image-2-center">
            <img src="https://html5up.net/uploads/demos/paradigm-shift/images/pic01.jpg" alt="" />
          </div>
          <div className="width-1">
            <div className="span-in-top">
              <p>
                <strong>Lorem ipsum dolor</strong> sit amet consectetur adipiscing elit.
                Duis dapibus rutrum facilisis. Class aptent taciti sociosqu ad litora
                torquent per conubia nostra, per inceptos himenaeos. Etiam tristique
                libero br eu nibh porttitor amet fermentum. Nullam venenatis erat id
                vehicula ultrices sed ultricies condimentum. Magna sed etiam consequat,
                et lorem adipiscing sed nulla. Volutpat nisl et tempus et dolor libero,
                feugiat magna tempus, sed et lorem adipiscing.
              </p>
            </div>
          </div>
        </div>
        <Paradigma2 />
      </div>
    </main>
  );
}

export default Paradigm;

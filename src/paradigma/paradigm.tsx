import React, { useState, useEffect, useCallback  } from "react";
import "./paradigma.css";
import Paradigma2 from "./2-para/paradigma2";
import { motion, AnimatePresence } from "framer-motion";
// import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";




function Paradigm() {
  // состояние для загрузки файла 
  const [downloadCount, setDownloadCount] = useState(0);
  // состояние для открытия картинок 
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [isOpen3, setIsOpen3] = useState(false);
  const [isOpen4, setIsOpen4] = useState(false);
  const [isOpen5, setIsOpen5] = useState(false);
  const [isOpen6, setIsOpen6] = useState(false);
  const [isOpen7, setIsOpen7] = useState(false);
  const [isOpen8, setIsOpen8] = useState(false);
  const [isOpen9, setIsOpen9] = useState(false);
  const [isOpen10, setIsOpen10] = useState(false);
  // начальный скрулл 
  useEffect(() => {
    window.scrollTo(0, 0);

    const savedCount = localStorage.getItem("downloadCount");
    if (savedCount !== null) {
      setDownloadCount(Number(savedCount));
    }
  }, []);



  useEffect(() => {
    localStorage.setItem("downloadCount", downloadCount.toString());
  }, [downloadCount]);
  // скачивание файла 
 const dowlandfile = useCallback((URL: string) => {
  setDownloadCount((prev) => prev + 1);
  const link = document.createElement("a");
  link.href = URL;
  link.download = "paradigm-shift.zip";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  console.log("Файл скачан:", URL);
}, []);
  // дефолтный цвет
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

  // фиксация nav bar 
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

  // проверка какой картинка открывается если се вместе открывается то нужно закрыть 2 картинки и открыть 1 картинку 
 useEffect(() => {
  const allOpen = [isOpen, isOpen2, isOpen3, isOpen4, isOpen5, isOpen6, isOpen7, isOpen8, isOpen9, isOpen10];

  const foto = () => {
    if (allOpen.every(Boolean)) {
      setIsOpen(false);
      setIsOpen2(false);
      setIsOpen3(false);
      setIsOpen4(false);
      setIsOpen5(false);
      setIsOpen6(false);
      setIsOpen7(false);
      setIsOpen8(false);
      setIsOpen9(false);
      setIsOpen10(false);
    }
  };

  console.log(isOpen , isOpen2, isOpen3, isOpen4, isOpen5, isOpen6, isOpen7, isOpen8, isOpen9, isOpen10);
  

  foto(); // проверяем сразу при изменении состояний
  window.addEventListener('resize', foto);
  return () => window.removeEventListener('resize', foto);
}, [isOpen, isOpen2, isOpen3, isOpen4, isOpen5, isOpen6, isOpen7, isOpen8, isOpen9, isOpen10]);


// навигация в другой компонент

const navigate = useNavigate();
const handleButtonClick = () => {
  navigate('/');
};


const link = () => {
  const links = 'https://t.me/paradigma';
  window.open(links, '_blank')
  return(links)
}


// принятие стиля в css для мобильной версии


  return (
    <main>
      <div className="paradigma d-flex">
        <div className="text-paradigma">
          <span className="sp">Paradigm Shift</span>
        </div>

        <div className="line-button">
          <div className="button-digma">
            <button type="submit" onClick={defoltcolor}>desktop</button>
            <button type='submit' onClick={defoltcolor}>tablet</button>
            <button type='submit' onClick={defoltcolor}>tablet(portrait)</button>
            <button type='submit' onClick={defoltcolor}>mobile</button>
          </div>
        </div>

        <div className="media-1button">
          <button onClick={handleButtonClick}>back</button>
        </div>

        <div className="local">
          <div className="local-content">
            <i onClick={link} className="fa-regular fa-paper-plane"></i>
            <button onClick={() => dowlandfile("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWvx6bXTsIwLDlHMAQ3eSEvpOF7GmZvbYy4g&s")}>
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
        <i
          className="fa-solid fa-down-long"
          onClick={() =>
            window.scrollTo({ top: 500, behavior: "smooth" })
          }
        ></i>
      </div>
      <div className="section d-flex">
        <div className="img-left">
          <div className="overlay-text">
            <h1>Paradigm Shift</h1>
            <p>
              A free responsive site template
              <br />
              designed by @ajlkn / HTML5 UP
            </p>
            <i
              className="fa-solid fa-down-long"
              onClick={() =>
                window.scrollTo({ top: 500, behavior: "smooth" })
              }
            ></i>
          </div>

          <div className="text-in-top">
            <span>
              <strong>Magna sed nullam nisl adipiscing</strong>
            </span>
          </div>
          <div className="text-in-top-2">
            <span>
              <strong>Feugiat consequat tempus ultrices</strong>
            </span>
          </div>
          <div className="text-in-top-3">
            <span>
              <strong>Ultrices erat magna sed condimentum</strong>
            </span>
          </div>
          <div className="text-in-top-4">
            <span>
              <strong>Erat aliquam</strong>
            </span>
            <span>
              Vehicula ultrices dolor amet ultricies et condimentum. Magna sed
              etiam consequat, et lorem adipiscing sed dolor sit amet,
              consectetur amet do eiusmod tempor incididunt ipsum suspendisse
              ultrices gravida.
            </span>
          </div>
          <div className="text-in-top-5">
            <span>
              <strong>Lorem gravida</strong>
            </span>
            <span>
              Proin aliquam facilisis ante interdum. Sed nulla amet lorem
              feugiat tempus aenean ornare velit lacus, ac varius sed enim
              lorem ullamcorper dolore. ac varius enim lorem ullamcorper
              dolore. Proin aliquam facilisis.
            </span>
          </div>
          <div className="text-in-top-6">
            <span>
              <strong>Duis sed adpiscing veroeros amet</strong>
            </span>
          </div>
          <div className="text-in-top-7">
            <span>
              <strong>Get in touch</strong>
            </span>
          </div>
          <div className="email-1">
            <span>
              <strong>Email</strong>
            </span>
            <a href="#">information@untitled.ext</a>
          </div>
          <div className="phone-1">
            <span>
              <strong>Phone</strong>
            </span>
            <a href="#">(000) 000-0000</a>
          </div>
          <div className="Address">
            <span>
              <strong>Address</strong>
            </span>
            <a href="#">
              1234 Somewhere Road #5432 Nashville, TN 00000-0000
            </a>
          </div>
        </div>
        <div className="image-center d-block">
          <div className="local-image-2-center">
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/pic01.jpg"
              alt=""
            />
          </div>
          <div className="width-1">
            <div className="span-in-top">
              <p>
                <strong>Lorem ipsum dolor</strong> sit amet consectetur
                adipiscing elit. Duis dapibus rutrum facilisis. Class aptent
                taciti sociosqu ad litora torquent per conubia nostra, per
                inceptos himenaeos. Etiam tristique libero br eu nibh
                porttitor amet fermentum. Nullam venenatis erat id vehicula 
                ultrices sed ultricies condimentum. Magna sed etiam
                consequat, et lorem adipiscing sed  nulla. Volutpat nisl et
                tempus et dolor libero, feugiat magna tempus, sed et lorem 
                adipiscing.
              </p>
            </div>
          </div>
          <div className="center-img">
            <div className="img-width">
              <img
                src="https://html5up.net/uploads/demos/paradigm-shift/images/pic02.jpg"
                alt=""
              />
            </div>
          </div>
          <div className="text-bottom">
            <span>
              <strong>Etiam tristique libero</strong> eu nibh porttitor amet
              fermentum. Nullam <br /> venenatis erat id vehicula ultrices sed
              ultricies condimentum.
            </span>
          </div>
          <div className="ul-center d-flex justify-content-center m-5 gap-5 ">
            <div className="li-center ">
              <ul>
                <li>
                  <i className="fa-solid fa-book-open"></i>
                  <span>Consequat tempus</span>
                </li>
                <li>
                  <i className="fa-solid fa-wifi"></i>
                  <span> Libero nullam</span>
                </li>
                <li>
                  <i className="fa-solid fa-location-dot"></i>
                  <span>Lorem ipsum dolor</span>
                </li>
              </ul>
            </div>
            <ul>
              <li>
                <i className="fa-brands fa-react"></i>
                <span>Etiam adipiscing</span>
              </li>
              <li>
                <i className="fa-solid fa-gear"></i>
                <span>Blandit condimentum</span>
              </li>
              <li>
                <i className="fa-brands fa-codepen"></i>
                <span>Nibh amet venenatis</span>
              </li>
            </ul>
          </div>
          <div className="l-center-text">
            <div className="full-center">
              <span>
                <strong>Integer mollis egestas</strong> nam maximus erat id
                euismod egestas. <br /> Pellentesque sapien ac quam. Lorem
                ipsum dolor sit nullam.
              </span>
            </div>
          </div>
          <div className="image-ts">
            <div className="center-local-img ">
              <img
                src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/01.jpg"
                alt=""
                onClick={() => setIsOpen(true)}
              />
            </div>
          </div>
          <div className="img-row">
            <div className="img-1-rigth">
              <img
                src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/02.jpg"
                alt=""
                onClick={() => setIsOpen2(true)}
              />
            </div>
            <div className="img-2-left">
              <img
                src="	https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/03.jpg"
                alt=""
                onClick={() => setIsOpen3(true)}
              />
            </div>
          </div>
          <div className="img-kol">
            <div className="img-center-kol">
              <img
                src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/04.jpg"
                alt=""
                onClick={() => setIsOpen4(true)}
              />
            </div>
          </div>
          <div className="i-m-g">
            <div className="psev">
              <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/05.jpg" alt=""
              onClick={() => setIsOpen5(true)}
              />
            </div>
          </div>
          <div className="img-pol-row">
            <div className="img-po-l">
              <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/06.jpg" alt=""
              onClick={() => setIsOpen6(true)}
              />
            </div>
            <div className="img-po-r">
              <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/07.jpg" alt=""
              onClick={() => setIsOpen7(true)}
              />
            </div>
          </div>
          {/* карттики 2 штуки  */}
          <div className="img-two">
            <div className="img-two-1">
              <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/08.jpg" alt="" 
              onClick={() => setIsOpen8(true)}
              />
            </div>
            <div className="img-two-2">
              <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/09.jpg" alt=""
              onClick={() => setIsOpen9(true)}
              />
            </div>
          </div>
          <div className="img-row-10 " >
            <div className="img-10-10">
              <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/10.jpg" alt=""
              onClick={() => setIsOpen10(true)}
              />
            </div>
          </div>
          <div className="all-pointer">
            <div className="pointer">
              <span><strong>Proin tempus feugiat</strong> sed varius enim lorem ullamcorper <br /> dolore aliquam aenean ornare velit lacus, ac varius enim lorem ullamcorper dolore.</span>
            </div>
            <div className="two-button-center d-flex justify-content-center align-items-center mt-4 gap-5">
              <button type='submit'>Download</button>
              <button type='submit'>Live Demo</button>
            </div>
            <div className="all-pointers-local">
              <div className="input-gmail-top">
              <div className="text-and-top">
                <span><strong>Auctor commodo</strong> interdum et Malesuada Famouss ac  ante ipsum primis in <br /> faucibus. Pellentesque venenatis dolor imperdiet dolor mattis sagittis.</span>
              </div>
            </div>
            <div className="input-stronges-2 d-flex justify-content-center align-items-center mt-5 gap-5">
              <form action="" className="d-flex justify-content-center align-items-center gap-5">
                <input type="text" placeholder="name" />
              <input type="Email" placeholder="Email" />
              </form>
            </div>
            <div className="textarea-center d-flex justify-content-center align-items-center mt-5 ">
              <textarea name="" id=""  placeholder="Message"></textarea>
            </div>
            <div className="button-rigth20  mt-5">
              <button type='submit'>Send Message</button>
            </div>
            </div>
          </div>
        </div>
        <Paradigma2 />
      </div>
      {/* Увеличенное фото  */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/01.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✖
            </button>
          </motion.div>


        )}
      </AnimatePresence>

      {/* Увеличенное фото 2 */}
      <AnimatePresence>
        {isOpen2 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen2(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/02.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen2(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 3 */}
      <AnimatePresence>
        {isOpen3 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen3(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/03.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen3(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 4 */}
      <AnimatePresence>
        {isOpen4 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen4(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/04.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen4(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 5 */}
      <AnimatePresence>
        {isOpen5 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen5(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/05.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen5(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 6 */}
      <AnimatePresence>
        {isOpen6 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen6(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/06.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen6(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 7 */}
      <AnimatePresence>
        {isOpen7 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen7(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/07.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen7(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 8 */}
      <AnimatePresence>
        {isOpen8 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen8(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/08.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen8(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 9 */}
      <AnimatePresence>
        {isOpen9 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen9(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/09.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen9(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Увеличенное фото 10 */}
      <AnimatePresence>
        {isOpen10 && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0, scaleZ: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scaleZ: 0.9 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsOpen10(false)}
          >
            <img
              src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/10.jpg"
              alt="full"
              className="modal-img"
            />
            <button className="close-btn" onClick={() => setIsOpen10(false)}>
              ✖
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Paradigm;

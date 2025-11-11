import './para2.css';
import { motion, AnimatePresence } from "framer-motion";
import { useState, useCallback, useRef } from "react";

function Paradigma2() {
    // одно состояние для всех модалок
    const [openImage, setOpenImage] = useState<number | null>(null);

    // useCallback для стабилизации обработчика
    const handleImageClick = useCallback((id: number) => {
        setOpenImage(id);
    }, []);
    console.log(openImage);

    type SaveDates = {
        lastbutton?: string;
        time?: string;
        location?: string;
    };

    // создаём ref для хранения данных
    const saveDataRef = useRef<SaveDates>({});

    // функция для сохранения данных
    const handleSaves = useCallback((data: SaveDates) => {
        saveDataRef.current = { ...saveDataRef.current, ...data };
        console.log("Текущие данные:", saveDataRef.current);

        try {
            localStorage.setItem("saveDataRef", JSON.stringify(saveDataRef.current));
            console.log("Сохранено в localStorage:", localStorage.getItem("saveDataRef"));
        } catch (error) {
            console.error("Ошибка при сохранении:", error);
        }
    }, []);

    // при нажатии кнопки сохраняем информацию
    const handleButtons = (buttonName: string) => {
        handleSaves({
            lastbutton: buttonName,
            time: new Date().toLocaleString(),
        });
    };

    // место положение при нажатие на кнопку
    const handleGetLocation = () => {
  // Проверяем поддержку геолокации
  if (!("geolocation" in navigator)) {
    console.log("Геолокация не поддерживается в этом браузере");
    alert("Ваш браузер не поддерживает определение местоположения");
    return;
  }

  // Добавляем индикатор загрузки
  console.log("Поиск вашего местоположения...");
  // Здесь можно добавить спиннер или сообщение пользователю

  // Добавляем таймаут для предотвращения зависания
  const geolocationOptions = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 60000 
  };

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const { latitude, longitude, accuracy } = position.coords;
      console.log(`✅ Местоположение получено (точность: ${accuracy}м):`, latitude, longitude);

      // Сохраняем данные
      const locationData = {
        latitude,
        longitude,
        accuracy,
        timestamp: new Date().toISOString()
      };
      
      localStorage.setItem("userLocation", JSON.stringify(locationData));
      
      // Отправляем данные
      handleSaves({
        lastbutton: "get-location",
        time: new Date().toLocaleString(),
        location: `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`
      });
      

    },
    (error) => {
      // Более детальная обработка ошибок
      let errorMessage = "Неизвестная ошибка";
      
      switch(error.code) {
        case error.PERMISSION_DENIED:
          errorMessage = "Вы запретили доступ к геолокации";
          break;
        case error.POSITION_UNAVAILABLE:
          errorMessage = "Не удалось определить местоположение";
          break;
        case error.TIMEOUT:
          errorMessage = "Время ожидания истекло";
          break;
        default:
          errorMessage = error.message;
      }
      
      console.error("❌ Ошибка определения местоположения:", errorMessage);
      alert(`Ошибка: ${errorMessage}`);
    },
    geolocationOptions
  );
};



    return (
        <>
            <div className="all-project-pointers">
                <div className="golyboy">
                    <span>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                        Assumenda fuga ut aliquam voluptatibus eius dolor harum culpa.
                        Explicabo at nostrum minima dolorum repellendus commodi pariatur
                        ipsam Earum blanditiis, aperiam neque?
                    </span>
                </div>

                <div className="xos">
                    <div className="local-im">
                        <p>
                            <strong>Lorem ipsum dolor</strong> sit amet consectetur adipiscing elit.
                            conubia nostra, per inceptos hisenaeos. tristique libero br eu nibh
                            porttitor amet Fermentum. Nullam venenatis Erat id vehicula ultrices
                            sed ultricies condimentum. Magna sed etiam consequat, et lorem adipiscing
                            sed nulla. Volutpat nisl et tempus et dolor libero, feugiat magna tempus,
                            sed et lorem adipiscing.
                        </p>
                    </div>
                </div>

                <div className="img-project">
                    <div className="width">
                        <img onClick={handleGetLocation}  src="https://html5up.net/uploads/demos/paradigm-shift/images/pic02.jpg" alt="" />
                    </div>
                </div>

                <div className="golyboy-top1">
                    <p><strong>Feugiat consequat tempus ultrices</strong></p>
                </div>

                <div className="text-p">
                    <p>
                        <strong>Etiam tristique libero</strong> eu nibh porttitor amet fermentum. Nullam venenatis erat id vehicula ultrices sed ultricies condimentum.
                    </p>
                </div>

                <div className="icon-items-2-e">
                    <div className="icon-item">
                        <ul>
                            <li> <i className="fa-solid fa-book-open"></i>
                                <span>Lorem ipsum dolor</span>
                            </li>
                            <li>
                                <i className="fa-solid fa-wifi"></i>
                                <span>Lorem ipsum dolor</span>
                            </li>
                            <li>
                                <i className="fa-solid fa-location-dot"></i>
                                <span>Lorem ipsum dolor</span>
                            </li>
                        </ul>
                    </div>
                    <div className="icon-item">
                        <ul>
                            <li> <i className="fa-solid fa-book-open"></i>
                                <span>Lorem ipsum dolor</span>
                            </li>
                            <li>
                                <i className="fa-solid fa-wifi"></i>
                                <span>Lorem ipsum dolor</span>
                            </li>
                            <li>
                                <i className="fa-solid fa-location-dot"></i>
                                <span>Lorem ipsum dolor</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="text-list-g">
                    <span>Vehicula ultrices sed ultricies condimentum. Magna sed etiam consequat, et lorem adipiscing sed nulla. Volutpat nisl et tempus et dolor libero, feugiat magna tempus, sed et lorem adipiscing.</span>
                </div>

                <div className="blok-grav">
                    <span><strong>ULTRICES ERAT MAGNA SED CONDIMENTUM</strong></span>
                </div>

                <div className="text-in-top-block-top">
                    <span>Integer mollis egestas nam maximus erat id euismod egestas. Pellentesque sapien ac quam. Lorem ipsum dolor sit nullam.</span>
                </div>

                <div className="text-in-top-block-bottom">
                    <h5><strong>Lorem ipsun dolor</strong></h5>
                    <span>Integer mollis egestas nam maximus erat id euismod egestas. Pellentesque sapien ac quam. Lorem ipsum dolor sit nullam.</span>
                </div>

                <div className="imege-row">
                    <div className="to-2">
                        <img
                            src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/fulls/01.jpg"
                            alt="full"
                            onClick={() => {
                                handleImageClick(1);
                                handleGetLocation();
                            }}
                        />
                    </div>
                    <div className="flex-block d-flex justify-content-center">
                        <div className="block-flex-img">
                            <img
                                src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/03.jpg"
                                alt="full"
                                onClick={() => {
                                     handleImageClick(3)
                                     handleGetLocation()
                                }}
                            />
                        </div>
                        <div className="flex">
                            <img
                                src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/02.jpg"
                                alt=""
                                onClick={() =>{
                                    handleImageClick(2)
                                    handleGetLocation()
                                }}
                            />
                        </div>
                    </div>
                    <div className="top-img-width-300 d-flex justify-content-center">
                        <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/04.jpg" alt=""
                            onClick={() => {
                                handleImageClick(4)
                                handleGetLocation()
                            }}
                        />
                    </div>
                </div>

                <div className="text-block">
                    <h5><strong>Lorem ipsum dolor</strong></h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer mollis egestas nam maximus erat id euismod egestas. Pellentesque sapien ac quam.</p>
                </div>

                <div className="img-container-1">
                    <div className="box">
                        <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/05.jpg" alt="full"
                            onClick={() => {
                                handleImageClick(5)
                                handleGetLocation()
                            }}
                        />
                    </div>
                    <div className="for-image-container-flex d-flex justify-content-center">
                        <div className="for-box">
                            <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/06.jpg" alt="full"
                                onClick={() => {
                                    handleImageClick(6)
                                    handleGetLocation()
                                }}
                            />
                        </div>
                        <div className="host-box-img">
                            <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/07.jpg" alt="full"
                                onClick={() => {
                                    handleImageClick(7)
                                    handleGetLocation()
                                }}
                            />
                        </div>
                    </div>
                </div>

                <div className="boxLocal-0-1-text">
                    <h5><strong>Lorem ipsum dolor</strong></h5>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer mollis egestas nam maximus erat id euismod egestas. Pellentesque sapien ac quam.</p>
                </div>

                <div className="containeres-2">
                    <div className="box-for-container-2 d-flex justify-content-center">
                        <div className="property-box">
                            <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/08.jpg" alt=""
                                onClick={() => {
                                    handleImageClick(8)
                                    handleGetLocation()
                                }}
                            />
                        </div>
                        <div className="pro-2">
                            <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/09.jpg" alt=""
                                onClick={() => {
                                    handleImageClick(9)
                                    handleGetLocation()
                                }}
                            />
                        </div>
                    </div>
                    <div className="containers-3">
                        <img src="https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/10.jpg" alt=""
                            onClick={() => {
                                handleImageClick(10)
                                handleGetLocation()
                            }}
                        />
                    </div>
                </div>

                <div className="quie-block">
                    <span>DUIS SED ADPISCING VEROEROS AMET</span>
                </div>

                <div className="text-proin">
                    <span><strong>Proin tempus feugiat </strong>sed varius enim lorem ullamcorper dolore aliquam aenean ornare velit lacus, ac varius enim lorem ullamcorper dolore.</span>
                </div>

                <div className="and-button-flex">
                    <div className="button-flex">
                        <button onClick={() => handleButtons('GET STARTED')}>GET STARTED</button>
                    </div>
                    <div className="button-f">
                        <button>LEARN MORE</button>
                    </div>
                </div>

                <section id="block-se" className="four">
                    <p>GET IN TOUCH</p>
                </section>

                <div className="text-paragrav">
                    <span> <strong>Auctor commodo</strong> interdum et malesuada fames ac ante ipsum primis in faucibus. Pellentesque venenatis dolor imperdiet dolor mattis sagittis.</span>
                </div>

                <div className="and-input-flex">
                    <div className="input-flex">
                        <input type="text" placeholder='Name' />
                    </div>
                    <div className="input-f">
                        <input type="email" name="email" placeholder='Email' />
                    </div>
                    <div className="texterea">
                        <textarea name="message" id="" placeholder='Message'></textarea>
                    </div>
                    <div className="send-message">
                        <button className='send'>Send Message</button>
                    </div>
                </div>
            </div>

            {/* одна модалка для всех изображений */}
            <AnimatePresence>
                {openImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="modal-mobile"
                    >
                        <img
                            src={
                                openImage === 1
                                    ? "https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/01.jpg"
                                    : openImage === 2
                                        ? "https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/02.jpg"
                                        : openImage === 3
                                            ? "https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/03.jpg"
                                            : openImage === 4
                                                ? "https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/04.jpg"
                                                : openImage === 5
                                                    ? 'https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/05.jpg'
                                                    : openImage === 6
                                                        ? 'https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/06.jpg'
                                                        : openImage === 7
                                                            ? 'https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/07.jpg'
                                                            : openImage === 8
                                                                ? 'https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/08.jpg'
                                                                : openImage === 9
                                                                    ? 'https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/09.jpg'
                                                                    : 'https://html5up.net/uploads/demos/paradigm-shift/images/gallery/thumbs/10.jpg'
                            }
                            alt=""
                            onClick={() => setOpenImage(null)}
                        />
                        <button type="button" onClick={() => setOpenImage(null)}>
                            X
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

        </>
    );
}

export default Paradigma2;

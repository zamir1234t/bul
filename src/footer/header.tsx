import "./footer.css";
import { Link, Outlet } from "react-router-dom";
import { useCallback,    useRef, } from "react";


function Header() {


  

  type savedData = {
    lastButton?: string | undefined
    time?: string | undefined
  }
  //  сохроняем данные 
  const saveDataRed = useRef<savedData>({})

  // функция для обновления данных
  const handleButtonClick = useCallback((data: savedData) => {
    saveDataRed.current = { ...saveDataRed.current, ...data }
    console.log(saveDataRed.current);

  }, [])
  if (saveDataRed.current) {
    console.log(saveDataRed.current);
  }

  // пример: при нажатии сохраняем информацию о кнопке

  const handleSaveButton = (buttonName: string) => {
    handleButtonClick({
      lastButton: buttonName,
      time: new Date().toLocaleString()
    })
  }

  const downloadFile = useCallback((URL: string) => {
    const link = document.createElement("a");
    link.href = URL;
    link.download = "paradigma.zip";
    document.body.appendChild(link);
    link.click();

    // Проверяем, есть ли элемент, прежде чем удалять
    if (document.body.contains(link)) {
      document.body.removeChild(link);
    }
  }, []);



  return (
    <>
      <header>
        <div className="button-2">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <Link to='men'>
                <button onClick={() => handleSaveButton("Live Demo")}>Live Demo</button>
              </Link>
            </div>
            <div className="inifin-21">
              <button onClick={() => downloadFile("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWvx6bXTsIwLDlHMAQ3eSEvpOF7GmZvbYy4g&s")}>Free Download (453,829)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <Link to='men'>
            <button onClick={() => handleSaveButton("Live Demo")} className="one-onli">Live Demo</button>
          </Link>
          <div className="two-2-button">
            <button
              onClick={() => downloadFile("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWvx6bXTsIwLDlHMAQ3eSEvpOF7GmZvbYy4g&s")}
              className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-3">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <Link to="/Massively">
                <button>Live Demo</button>
              </Link>
            </div>
            <div className="inifin-21">
              <button>Free Download (623,822)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <Link to='/massively'><button className="one-onli">Live Demo</button></Link>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-4">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-5">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-6">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-7">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-8">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-9">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
        <div className="button-10">
          <div className="rigth-20 d-flex">
            <div className="top-inifin-20">
              <button>Live Demo</button>
            </div>
            <div className="inifin-21">
              <button>Free Download (398,559)</button>
            </div>
          </div>
        </div>
        <div className="one-1-buttton d-flex">
          <button className="one-onli">Live Demo</button>
          <div className="two-2-button">
            <button className="two-onli">Download</button>
          </div>
        </div>
      </header>
      <Outlet />
    </>
  );
}

export default Header;

import "./App.css";

export default function App() {
  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">SWAPI Interface</h1>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Пошук</h5>
          <div className="row g-2">
            <div className="col-md-4">
              <select className="form-select">
                <option>Персонажі</option>
                <option>Планети</option>
                <option>Кораблі</option>
              </select>
            </div>
            <div className="col-md-6">
              <input
                type="text"
                className="form-control"
                placeholder="Введіть ім'я..."
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100">Знайти</button>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Luke Skywalker</h5>
              <p className="card-text">Стать: Чоловіча</p>
              <p className="card-text">Ріст: 172</p>
              <p className="card-text">Вага: 77</p>
            </div>
          </div>
        </div>

        <div className="col-md-4 mb-3">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Darth Vader</h5>
              <p className="card-text">Стать: Чоловіча</p>
              <p className="card-text">Ріст: 202</p>
              <p className="card-text">Вага: 136</p>
            </div>
          </div>
        </div>
      </div>

      <nav>
        <ul className="pagination justify-content-center">
          <li className="page-item disabled">
            <a className="page-link">Назад</a>
          </li>
          <li className="page-item active">
            <a className="page-link">1</a>
          </li>
          <li className="page-item">
            <a className="page-link">2</a>
          </li>
          <li className="page-item">
            <a className="page-link">3</a>
          </li>
          <li className="page-item">
            <a className="page-link">Вперед</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

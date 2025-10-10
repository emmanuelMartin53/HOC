import { Component } from "react";
import countHits from "./countHits";
import vegeta from './vegeta.png';
import 'bootstrap/dist/css/bootstrap.min.css';

class Vegeta extends Component {

  render() {
    const {name, addOneHit, hocState, life} = this.props

    const lifeValue = life > 0 ? (<td>{life} %</td>) : (<td><span className="badge bg-danger">"Tes mort !!!"</span></td>);

    const button = life > 0 ? (
        <button
          onClick={addOneHit}
          className="btn btn-success mt-2"
        >
          {name} Frappe
        </button>) :

        (  <button
          className="btn btn-danger mt-2 disabled"
        >
          Mort
        </button>)

    return (
      <div className="col-12 col-md-4 character-col">
        <img src={vegeta} alt="Vegeta" className="img-fluid" />
        {button}


        <table className="table table-striped mt-2">
          <thead>
            <tr>
              <th>Coups</th>
              <th>Vie</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>{hocState.hits}</td>
              {lifeValue}
            </tr>
          </tbody>
        </table>
      </div>
    );
  }
}

const vegataHits = countHits(Vegeta , 10)
export default vegataHits;

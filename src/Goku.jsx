import { Component } from "react";
import countHits from "./countHits";
import goku from './goku.png';
import 'bootstrap/dist/css/bootstrap.min.css';

class Goku extends Component {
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
        <img src={goku} alt="Vegeta" className="img-fluid" />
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


const gokuHits = countHits(Goku, 20);
export default gokuHits;

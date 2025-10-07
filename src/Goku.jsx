import { Component } from "react";
import goku from './goku.png';
import 'bootstrap/dist/css/bootstrap.min.css';

class Goku extends Component {
  state = {
    hits: 0
  };

  addOne = () => {
    this.setState(prevState => ({ hits: prevState.hits + 1 }));
  };

  render() {
    return (
      <div className="col-12 col-md-4 character-col">
        <img src={goku} alt="Vegeta" className="img-fluid" />
        <button
          onClick={this.addOne}
          className="btn btn-success mt-2"
        >
          Frapper
        </button>

        <table className="table table-striped mt-2">
          <thead>
            <tr><th>Coups</th></tr>
          </thead>
          <tbody>
            <tr><td>{this.state.hits}</td></tr>
          </tbody>
        </table>
      </div>
    );
  }
}

export default Goku;

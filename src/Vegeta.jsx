import { Component } from "react";
import vegeta from './vegeta.png';
import 'bootstrap/dist/css/bootstrap.min.css';

class Vegeta extends Component {
  state = {
    hits: 0
  };

  addOne = () => {
    this.setState(prevState => ({ hits: prevState.hits + 1 }));
  };

  render() {
    return (
      <div className="col-12 col-md-4 character-col">
        <img src={vegeta} alt="Vegeta" className="img-fluid" />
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

export default Vegeta;

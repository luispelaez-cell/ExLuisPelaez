import {Component} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-exercicis',
  imports: [FormsModule],
  templateUrl: './exercicis.html',
  styleUrl: './exercicis.css',
})
export class Exercicis {
  equipo = {
    nombre: '',
    edad: null
  };
  constructor(private http: HttpClient) {

  }
  //1
  getJugadors(){
    this.http.get("http://localhost:3000/jugadors").subscribe(res =>{
    console.log(res)

    })
  }
  //2
  modificarDatos() {
    if (!this.equipo.nombre) {
      alert("Debes indicar el nombre del usuario para modificar");
      return;
    }

    this.http.post(`http://localhost:3080/jugador/merge/${this.equipo.nombre}`, this.equipo)
      .subscribe({
        next: res => console.log("Documento modificado:", res),
        error: err => console.error("Error:", err.error.message)
      });
  }
}

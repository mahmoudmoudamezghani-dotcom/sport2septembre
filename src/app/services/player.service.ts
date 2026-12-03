import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  playerURL: string = "http://localhost:3000/players"

  constructor(private httpClient: HttpClient) { }
  //req 1
  getAllplayers() {
    return this.httpClient.get(this.playerURL);
  }
  //req 2


  getplayerById(id: number) {
    return this.httpClient.get(this.playerURL + "/" + id);
  }
  //req 3
  deleteplayerById(id: number) {
    return this.httpClient.delete(this.playerURL + "/" + id);

  }
  //req 4
  addplayer(player: any) {
    return this.httpClient.post(this.playerURL, player);
  }
  //req 5:
  editplayer(newplayer: any) {
    return this.httpClient.put(this.playerURL, newplayer);
  }

}

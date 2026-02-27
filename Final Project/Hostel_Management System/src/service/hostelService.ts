import {Rooms}  from "../model/rooms";
import {Resident} from "../model/residents";
import {roomsAvailability} from "../data/roomsData";


export class HostelService{


    private rooms:Rooms[] = [];
    private residents:Resident[] = [];

    constructor(){}

    loadData():void{
        const storedRooms = localStorage.getItem('rooms'); //! Browser provide this local storage -- upto 5 Mb
        const storedResidents = localStorage.getItem('residents');

        console.log(storedRooms);
        console.log(storedResidents);
        
        
      
    }

}
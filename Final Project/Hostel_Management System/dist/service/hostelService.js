export class HostelService {
    constructor() {
        this.rooms = [];
        this.residents = [];
    }
    loadData() {
        const storedRooms = localStorage.getItem('rooms'); //! Browser provide this local storage -- upto 5 Mb
        const storedResidents = localStorage.getItem('residents');
        console.log(storedRooms);
        console.log(storedResidents);
    }
}

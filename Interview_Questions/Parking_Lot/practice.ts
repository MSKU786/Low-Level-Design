class Floor {
  constructor(
    readonly floorNumber: number,
    readonly spots: Spot[],
  ) {}
}

class Spot {
  isAvaiable: true;
  private vehcileAssign: null | Vehicle;
  constructor(
    readonly id: string,
    readonly type: VehicleType,
  ) {}

  isOccupied() {
    return this.isAvaiable;
  }

  setOccupied(vehcile: Vehicle) {
    if (this.isOccupied()) {
      throw new Error('Spot already occupied');
    }
    this.isAvaiable = false;
    this.vehcileAssign = vehicle;
  }

  releaseSpot(vehicle: Vehicle) {
    if (this.vehcileAssign === vehicle) {
      return this.freeSpot();
    }
    return new Error('No vehicle or another vehcile Parked');
  }

  private freeSpot() {
    this.isAvaiable = true;
    return true;
  }
}

enum VehicleType {
  BIKE,
  CAR,
  TRUCK,
}

class Vehicle {
  constructor(
    readonly driveId: string,
    readonly type: VehicleType,
  ) {}
}

class Ticket {
  private createTimeStamp: Date;
  readonly id: string;
  constructor(
    readonly slotId: string,
    readonly vehcile: Vehicle,
  ) {
    this.createTimeStamp = new Date(Date.now());
    this.id = crypto.randomUUID();
  }

  evaluateCost(): number {
    const time = Math.ceil(new Date(Date.now()) - this.createTimeStamp) / 60000;
    switch (this.vehcile.type) {
      case VehicleType.CAR:
        return time * 1;
      case VehicleType.BIKE:
        return time * 0.8;
      case VehicleType.TRUCK:
        return time * 2;
      default:
        return 100;
    }

    return 100;
  }
}

class ParkingLot {
  private ticketMap : Map<string, Ticket>();
  private spotMap : Map<string, Spot>();
  private floor : Floor[]
  constructor() {
    this.ticketMap = new Map();
    this.spotMap = new Map();
    this.floor = [];
  }

  private addFloor(floor: Floor) {
    this.floor.push(floor);
    floor.spots.map((spot) => this.spotMap.set(spot.id, spot);
  }

  park(type: VehicleType, driveId: string) {
    const spot = this.isSpotAvailable(type);
    if (!spot) {
      return {spot: null , err: "no spot available"}
    }

    const vehcile = new Vehicle( driveId, type);
    spot.setOccupied(vehcile);
    const ticket = new Ticket(spot.id , vehcile);
    this.ticketMap.set(ticket.id, ticket);
    return ticket;
  }

  unpark(ticketId: string) {
    const ticket = this.ticketMap.get(ticketId);
    if (!ticket) {
      return {cost: null, err: "No ticket found invalid ticket"}
    }

    const cost = ticket.evaluateCost();
    const spot = this.spotMap.get(ticket.slotId);
    const vehicle = ticket.vehcile;

    spot?.releaseSpot(vehicle);
    return cost;
  }


  private isSpotAvailable(type: VehicleType) {
    for (let i=0; i<this.floor.length; i++) {
      let floor = this.floor[i];
      for (let j=0; j<floor.spots.length; j++) {
        let spot = floor.spots[i];
        if (spot.type === type && !spot.isOccupied()) {
          return spot; 
        }
      } 
    }
    return null;
  }

  totalFreeSlot() {
    const ans = {
      VehicleType.BIKE = 0, 
      VehicleType.CAR = 0,
      VehicleType.TRUCK = 0,
    } 

    for (let i=0; i<this.floor.length; i++) {
      const floor = this.floor[i];
      for (let j=0; j<floor.spots.length; j++) {
        const spot = floor.spots[i]
        if (!spot.isOccupied()) {
          ans[spot.type]++;
        }
      }
    }
    
    return ans;
  }
}

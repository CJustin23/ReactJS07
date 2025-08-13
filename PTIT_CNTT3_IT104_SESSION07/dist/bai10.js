class MenuItem {
    constructor(id, name, price) {
        this.id = id;
        this.name = name;
        this.price = price;
    }
}
class Table {
    constructor(id, capacity, available) {
        this.id = id;
        this.capacity = capacity;
        this.available = available;
    }
}
class Reservation {
    constructor(id, customerName, tableId) {
        this.id = id;
        this.customerName = customerName;
        this.tableId = tableId;
    }
}
class Order {
    constructor(id, tableId, items) {
        this.id = id;
        this.tableId = tableId;
        this.items = items;
    }
    getTotal() {
        let total = 0;
        for (let i = 0; i < this.items.length; i++) {
            total += this.items[i].price;
        }
        return total;
    }
}
class Restaurant {
    constructor(menu, tables, reservations, orders) {
        this.menu = [];
        this.tables = [];
        this.reservations = [];
        this.orders = [];
    }
    addMenuItem(item) {
        this.menu.push(item);
    }
    addTable(table) {
        this.tables.push(table);
    }
    mamakeReservationke(reservation) {
        const table = this.tables.find(t => t.id === reservation.tableId && t.available);
        if (table) {
            table.available = false;
            this.reservations.push(reservation);
            console.log(`Đã xác nhận đặt bàn cho ${reservation.customerName} tại bàn ${reservation.tableId}`);
        }
        else {
            console.log(`Bàn ${reservation.tableId} Không có sẵn`);
        }
    }
    placeOrder(order) {
        const table = this.tables.find(t => t.id === order.tableId && !t.available);
        if (table) {
            this.orders.push(order);
            console.log(`Món ăn đã được đặt cho bàn ${order.tableId}. Tổng cộng: $${order.getTotal()}`);
        }
        else {
            console.log(`Bàn ${order.tableId} Vân chưa được đặt`);
        }
    }
    generateBill(tableId) {
        const table = this.tables.find(t => t.id === tableId);
        if (!table) {
            console.log(`Bàn ${tableId} không tồn tại`);
            return;
        }
        const tableOrders = this.orders.filter(order => order.tableId === tableId);
        if (tableOrders.length === 0) {
            console.log(`Không tìm thấy danh sách món ăn cho bàn ${tableId}.`);
            return;
        }
        const total = tableOrders.reduce((sum, order) => sum + order.getTotal(), 0);
        console.log(`Hóa đơn cho bàn ${tableId}: $${total}`);
        table.available = true;
        this.orders = this.orders.filter(order => order.tableId !== tableId);
        this.reservations = this.reservations.filter(res => res.tableId !== tableId);
    }
}
const restaurant = new Restaurant([], [], [], []);
restaurant.addMenuItem(new MenuItem(1, "Phở bò", 50));
restaurant.addMenuItem(new MenuItem(2, "Bún chả", 40));
restaurant.addMenuItem(new MenuItem(3, "Cà phê sữa", 20));
restaurant.addTable(new Table(1, 4, true));
restaurant.addTable(new Table(2, 2, true));
restaurant.mamakeReservationke(new Reservation(1, "Nguyễn Văn A", 1));
restaurant.mamakeReservationke(new Reservation(2, "Trần Thị B", 2));
restaurant.mamakeReservationke(new Reservation(3, "Phạm Văn C", 1));
restaurant.placeOrder(new Order(1, 1, [
    new MenuItem(1, "Phở bò", 50),
    new MenuItem(3, "Cà phê sữa", 20)
]));
restaurant.placeOrder(new Order(2, 2, [
    new MenuItem(2, "Bún chả", 40)
]));
restaurant.generateBill(1);
restaurant.generateBill(2);
restaurant.generateBill(3);

import React, { useState, useEffect } from 'react';

// Helper functions
const getRandomInt = (min, max, multiple = 1) => {
  const random = Math.floor(Math.random() * ((max - min + 1) / multiple)) * multiple + min;
  return random;
};

const createRandomOrder = (id) => {
//   const orderStatus = Math.random() < 0.5 ? 'PENDING' : 'ACCEPTED';
  const orderStatus = 'PENDING'
  const now = Date.now();
  if (orderStatus === 'PENDING') {
    return {
      orderId: id,
      orderStatus,
      createdAt: now - getRandomInt(0, 30000), // within past 30 seconds
    };
  } else {
    return {
      orderId: id,
      orderStatus,
      acceptedAt: now,
      preparationTime: getRandomInt(5, 60, 5), // multiples of 5 between 5 and 60
    };
  }
};

const TestTimer = () => {
  const [orders, setOrders] = useState([]);
  const [timerId, setTimerId] = useState(null);

  useEffect(() => {
    // Create random orders
    const initialOrders = Array.from({ length: 3 }, (_, index) => createRandomOrder(index + 1));
    setOrders(initialOrders);
  }, []);

  useEffect(() => {
    if (timerId) {
      clearTimeout(timerId);
    }
    setNextTimer();
  }, [orders]);

  const setNextTimer = () => {
    let sortedOrders = [...orders].sort((a, b) => {
      const now = Date.now();
      const timeA = a.orderStatus === 'PENDING'
        ? a.createdAt + 30000 - now
        : a.acceptedAt + a.preparationTime * 1000 - now;
      const timeB = b.orderStatus === 'PENDING'
        ? b.createdAt + 30000 - now
        : b.acceptedAt + b.preparationTime * 1000 - now;
      return timeA - timeB;
    });
    sortedOrders = sortedOrders?.filter(o =>  o.orderStatus !== "COMPLETED")
    if (sortedOrders.length === 0)  {console.log('All done'); return;}

    const nextOrder = sortedOrders[0];
    const now = Date.now();
    const nextTime = nextOrder.orderStatus === 'PENDING'
      ? nextOrder.createdAt + 30000 - now
      : nextOrder.acceptedAt + nextOrder.preparationTime * 1000 - now;

    console.log(`Setting timer for Order ${nextOrder.orderId} with status ${nextOrder.orderStatus} in ${nextTime/1000} secs`);

    const timer = setTimeout(() => {
      setOrders(prevOrders => {
        const updatedOrders = prevOrders.filter(o => o.orderId !== nextOrder.orderId && o.orderStatus !== "COMPLETED");
        const order = prevOrders.find(o => o.orderId === nextOrder.orderId);
        if (order && order.orderStatus === nextOrder.orderStatus && order.orderStatus !== "COMPLETED") {
          console.log(`Order ${order.orderId} with status ${order.orderStatus} is being logged.`);
        }
        return updatedOrders;
      });
    }, nextTime);

    setTimerId(timer);
  };

  const acceptOrder = (orderId) => {
    setOrders(prevOrders => prevOrders.map(order => 
      order.orderId === orderId ? {
        ...order,
        orderStatus: 'ACCEPTED',
        acceptedAt: Date.now(),
        preparationTime: 5
      } : order
    ));
  };

  const completeOrder = (orderId) => {
    setOrders(prevOrders => prevOrders.map(order => 
      order.orderId === orderId ? { ...order, orderStatus: 'COMPLETED' } : order
    ));
  };

  return (
    <div>
      <h1>Orders</h1>
      <ul>
        {orders.map(order => (
          <li key={order.orderId} style={{display: 'flex'}}>
            <p>Order ID: {order.orderId}</p>
            <p>Status: {order.orderStatus}</p>
            {order.orderStatus === 'PENDING' && (
              <button onClick={() => acceptOrder(order.orderId)}>Accept</button>
            )}
            {order.orderStatus === 'ACCEPTED' && (
              <button onClick={() => completeOrder(order.orderId)}>Complete</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TestTimer;

import { useState, useEffect } from 'react';
import './index.css';

function CarouselPage() {
  const images = [
    'https://i.pinimg.com/originals/16/12/3e/16123ea1cf8f9270bbc0cdd55b768070.jpg',
    'https://i.ytimg.com/vi/_cGqz85wvnU/oar2.jpg?sqp=-oaymwEkCJUDENAFSFqQAgHyq4qpAxMIARUAAAAAJQAAyEI9AICiQ3gB&rs=AOn4CLBwUtB5sySPt6LUF2txNI4EgxYuCQ',
    'https://th.bing.com/th/id/OIP.vavndjHeQE5IOHBOFjfycgAAAA?w=187&h=333&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3',
    'https://www.remotestaff.ph/wp-content/uploads/2023/02/Limit-Your-Social-Media-Use.jpg',
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel-page">
      <h1> Motivate YourSelf</h1>

      <div className="carousel">
        <button
          onClick={() =>
            setCurrent(current === 0 ? images.length - 1 : current - 1)
          }
        >
          ❮
        </button>

        <img src={images[current]} alt="slide" />

        <button onClick={() => setCurrent((current + 1) % images.length)}>
          ❯
        </button>
      </div>
    </div>
  );
}

export default CarouselPage;

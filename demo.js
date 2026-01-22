<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>RakshaPulse</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- React CDN -->
  <script src="https://unpkg.com/react@18/umd/react.development.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js" crossorigin></script>

  <!-- Babel for JSX -->
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>

  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: Arial, sans-serif;
    }

    body {
      background: #f4f6f9;
    }

    .header {
      background: #b71c1c;
      color: white;
      text-align: center;
      padding: 25px;
    }

    section {
      background: white;
      margin: 20px;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.1);
    }

    h2 {
      color: #b71c1c;
      margin-bottom: 10px;
    }

    ul {
      margin-left: 20px;
    }

    .bracelet {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }

    .card {
      background: #fff3f3;
      padding: 20px;
      border-radius: 6px;
      text-align: center;
      font-weight: bold;
    }

    .footer {
      text-align: center;
      padding: 15px;
      background: #222;
      color: white;
      margin-top: 30px;
    }
  </style>
</head>

<body>
  <div id="root"></div>

  <script type="text/babel">
    function RakshaPulseApp() {
      return (
        <div>
          <header className="header">
            <h1>RakshaPulse</h1>
            <p>Smart Safety Bracelet Emergency System</p>
          </header>

          <section>
            <h2>Primary Member</h2>
            <p><strong>Name:</strong> A. Pavithra</p>
          </section>

          <section>
            <h2>About RakshaPulse</h2>
            <p>
              RakshaPulse is a women safety application connected to a smart
              bracelet. In emergency situations, pressing the SOS button
              instantly sends the user’s live location to the nearest police
              station.
            </p>
            <ul>
              <li>🚨 SOS Emergency Button</li>
              <li>📍 Live Location Tracking</li>
              <li>👮 Instant Police Alert</li>
              <li>☀️ Solar Powered Bracelet</li>
            </ul>
          </section>

          <section>
            <h2>Smart Bracelet Features</h2>
            <div className="bracelet">
              <div className="card">SOS Button</div>
              <div className="card">GPS Tracking</div>
              <div className="card">Solar Charging</div>
              <div className="card">24/7 Active</div>
            </div>
          </section>

          <section>
            <h2>Project Team</h2>
            <ul>
              <li>B. Lakshmi Prasanna</li>
              <li>M. Shyamala</li>
              <li>A. Pavithra</li>
              <li>K. Sree Siri</li>
            </ul>
          </section>

          <footer className="footer">
            © 2026 RakshaPulse | Women Safety Application
          </footer>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(<RakshaPulseApp />);
  </script>
</body>
</html>

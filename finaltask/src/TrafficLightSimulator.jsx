<html>
<head>
    <title>Traffic Light Simulator</title>
    <style>
        body {
            margin: 0;
            height: 100vh;
            background: #222;
            display: flex;
            justify-content: center;
            align-items: center;
        }
        .casing {
            background: #333;
            border-radius: 30px;
            padding: 30px 20px;
            box-shadow: 0 0 20px #111;
            display: flex;
            flex-direction: column;
            gap: 20px;
            width: 100px;
        }
        .light {
            width: 60px;
            height: 60px;
            border-radius: 50%;
            background: #222;
            box-shadow: 0 0 10px #111 inset;
            margin: 0 auto;
            border: 4px solid #111;
        }
        .red {
            background: #3a1818;
        }
        .yellow {
            background: #3a3918;
        }
        .green {
            background: #183a18;
        }
    </style>
</head>
<body>
    <div class="casing">
        <div class="light red"></div>
        <div class="light yellow"></div>
        <div class="light green"></div>
    </div>
</body>
</html>

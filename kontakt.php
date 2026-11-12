<?php
// ----------------------------------------------------------------------------------------------------
// OBRADA KONTAKT FORME (po uzoru na obrada.php sa vežbi)
// Pokreće se na serveru sa PHP-om (npr. XAMPP: htdocs/portfolio/ pa otvori http://localhost/portfolio/)

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // htmlspecialchars štiti stranicu od ubacivanja HTML/JS koda kroz formu
    $ime    = htmlspecialchars(trim($_POST["ime"] ?? ""));
    $email  = htmlspecialchars(trim($_POST["email"] ?? ""));
    $poruka = htmlspecialchars(trim($_POST["poruka"] ?? ""));

    // Provera i na serveru — JS validacija može da se zaobiđe
    $greske = [];
    if ($ime == "") {
        $greske[] = "Ime i prezime je obavezno.";
    }
    if (!filter_var(htmlspecialchars_decode($email), FILTER_VALIDATE_EMAIL)) {
        $greske[] = "Email adresa nije ispravna.";
    }
    if (strlen($poruka) < 10) {
        $greske[] = "Poruka mora imati bar 10 karaktera.";
    }

    // Ako je sve u redu, poruka se upisuje u fajl poruke.txt
    // (kasnije se ovde može dodati upis u MySQL bazu ili slanje mejla funkcijom mail())
    if (count($greske) == 0) {
        $red = date("d.m.Y H:i") . " | " . $ime . " | " . $email . " | " . str_replace("\n", " ", $poruka) . "\n";
        file_put_contents("poruke.txt", $red, FILE_APPEND);
    }
?>
<!DOCTYPE html>
<html lang="sr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Poruka — Nikola Radošević</title>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <style>
        .rezultat {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 25px;
        }

        .rezultat-kartica {
            max-width: 520px;
            width: 100%;
            background-color: var(--svetla);
            color: var(--tamna);
            padding: 40px;
            border-radius: var(--radijus);
        }

        .rezultat-kartica h1 {
            margin: 0 0 12px;
            font-size: 34px;
        }

        .result-box {
            border: 1px solid rgba(148, 148, 148, 0.4);
            border-radius: 10px;
            padding: 14px 16px;
            margin-bottom: 10px;
        }

        .result-box span {
            display: block;
            font-size: 13px;
            color: var(--siva);
        }

        .lista-gresaka {
            color: #c0392b;
            padding-left: 20px;
        }

        .rezultat-kartica .dugme {
            margin-top: 16px;
            background-color: var(--tamna);
            color: var(--limeta);
        }
    </style>
</head>

<body>
    <div class="rezultat">
        <div class="rezultat-kartica">

            <?php if (count($greske) == 0) { ?>

                <h1>Hvala, <?php echo $ime; ?>! ✓</h1>
                <p>Poruka je primljena. Javiću ti se na mejl u najkraćem roku.</p>

                <div class="result-box"><span>Email</span><?php echo $email; ?></div>
                <div class="result-box"><span>Poruka</span><?php echo nl2br($poruka); ?></div>

            <?php } else { ?>

                <h1>Ups, nešto nije u redu</h1>
                <ul class="lista-gresaka">
                    <?php foreach ($greske as $g) { echo "<li>" . $g . "</li>"; } ?>
                </ul>

            <?php } ?>

            <a href="index.html#kontakt" class="dugme">← Nazad na sajt</a>
        </div>
    </div>
</body>

</html>
<?php
} else {
    header("Location: index.html");
    exit;
}
?>

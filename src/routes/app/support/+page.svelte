<script>
  let name = "Support"
  let frage1 = "Wie erstelle ich einen Account?"
  let antwort1 = "Du kannst dich anmelden."
  let frage2 = "Wie ändere ich mein Passwort?"
  let antwort2 = "In deinen Einstellungen."
</script>

<h1>{name}</h1>

<p>Willkommen auf unserer Support Seite!</p>

<h2>Häufige Fragen</h2>

<h3>{frage1}</h3>
<p>{antwort1}</p>

<h3>{frage2}</h3>
<p>{antwort2}</p>

<h2>Noch Fragen?</h2>

<button>Support kontaktieren</button>

<style>
  h1 {
    color: blueviolet;
  }

  body {
    background: black;
    color: white;
  }

  p {
    color: gray;
  }

  button {
    background: blueviolet;
    color: white;
  }
</style>
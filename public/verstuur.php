<?php
// Verwerkt het offerteformulier. Pas deze twee regels aan:
$ontvanger = 'hallo@jouwdomein.nl';      // hier komen de aanvragen binnen
$afzender  = 'website@jouwdomein.nl';    // moet een adres op je eigen domein zijn

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Location: /contact/'); exit; }

// Onzichtbaar veld: alleen spamrobots vullen dit in.
if (!empty($_POST['website_url'])) { header('Location: /bedankt/'); exit; }

function veld(string $naam, int $max = 200): string {
    $w = $_POST[$naam] ?? '';
    return is_string($w) ? mb_substr(trim(str_replace("\0", '', $w)), 0, $max) : '';
}
function regel(string $w): string { return preg_replace('/[\r\n]+/', ' ', $w); }

$wensen = [
    'compleet'  => 'Website met hosting en onderhoud',
    'hosting'   => 'Website met hosting',
    'onderhoud' => 'Website met onderhoud',
    'website'   => 'Alleen de website',
    'anders'    => 'Iets anders of weet ik nog niet',
];
$naam     = regel(veld('naam'));
$bedrijf  = regel(veld('bedrijf'));
$email    = regel(veld('email'));
$telefoon = regel(veld('telefoon', 40));
$huidig   = regel(veld('huidig'));
$wens     = $wensen[veld('wens')] ?? 'Niet ingevuld';
$bericht  = veld('bericht', 5000);

$fout = '';
if ($naam === '' || $bedrijf === '') $fout = 'Vul je naam en bedrijfsnaam in.';
elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) $fout = 'Dit e-mailadres klopt niet. Controleer het en probeer het opnieuw.';
elseif (empty($_POST['akkoord'])) $fout = 'Vink aan dat we je gegevens mogen gebruiken om te antwoorden.';

if ($fout === '') {
    $tekst = "Naam: $naam\nBedrijf: $bedrijf\nE-mail: $email\nTelefoon: $telefoon\n"
           . "Huidige website: $huidig\nWens: $wens\n\n$bericht\n";
    $koppen = ['From' => "Grow Easy <$afzender>", 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8'];
    $onderwerp = '=?UTF-8?B?' . base64_encode(mb_substr("Offerteaanvraag van $bedrijf", 0, 40)) . '?=';
    if (mail($ontvanger, $onderwerp, $tekst, $koppen)) { header('Location: /bedankt/', true, 303); exit; }
    $fout = "Je aanvraag is niet verstuurd door een storing. Mail ons op $ontvanger.";
    http_response_code(500);
} else {
    http_response_code(422);
}

// De foutpagina is een gewone pagina van de site (src/pages/verzendfout.astro).
// Hier zetten we alleen de melding erin, zodat de vormgeving altijd klopt.
$melding = htmlspecialchars($fout, ENT_QUOTES, 'UTF-8');
$pagina = @file_get_contents(__DIR__ . '/verzendfout/index.html');
if ($pagina === false) {
    $pagina = '<!DOCTYPE html><html lang="nl"><head><meta charset="utf-8"><meta name="robots" content="noindex">'
            . '<title>Aanvraag niet verstuurd</title></head><body><h1>Je aanvraag is nog niet verstuurd</h1>'
            . '<p><!--FOUT--><!--/FOUT--></p><p><a href="/contact/">Terug naar het formulier</a></p></body></html>';
}
header('Content-Type: text/html; charset=UTF-8');
echo preg_replace_callback('/<!--FOUT-->.*?<!--\/FOUT-->/s', fn() => $melding, $pagina, 1);

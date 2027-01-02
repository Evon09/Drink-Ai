<p align="right"><b>English</b> · <a href="README.pt.md">Português</a></p>

<h1 align="center">DrinkAi</h1>

<p align="center">A small garden that flavors <b>sparkling water</b>.<br>3D-printed pumps, few motors and floors that stack.</p>

<p align="center">
  <a href="https://evon09.github.io/Drink-Ai/?lang=en"><b>Site</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en"><b>3D model and VR</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en"><b>3D circuit guide</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/docs/app.html?lang=en"><b>App</b></a> ·
  <a href="https://evon09.github.io/Drink-Ai/versoes/?lang=en"><b>Versions</b></a>
</p>

<p align="center">
  <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en"><img src="docs/img/explode.gif" width="500" alt="The machine spins while its parts come apart and go back together. Click to open it in 3D"></a>
</p>

Each flavor sits in a 250 ml bottle with its own printed pump. Instead of one motor per pump, a tower turns in the middle of the floor, stops over the pump you chose and pours a few ml into the cup. Need more flavors? Print another floor and put it on top.

> [!WARNING]
> **Work in progress.** The design, the circuit and the [test sketches](codigo) are ready, but this machine has not been printed or built yet, and most of the sketches have not run on a real board. One pump of the first version was printed and it moved water. The pump of this model still has to be tested. [Help is welcome](#help-wanted).

## How it works

| The tower picks | The pump doses | The floors stack |
|---|---|---|
| ![Ten pumps around the tower](docs/img/por-dentro.png) | ![Peristaltic pump taken apart](docs/img/bomba.png) | ![The upper floor being lifted off](docs/img/andares.png) |
| It turns until the motor blade lines up with the slot of one pump. | Rollers squeeze a silicone tube, so the flavor only touches the tube. | The towers lock together with a claw, so a single motor turns them all. |

### One floor first, another later

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?andares&lang=en"><img src="docs/img/segundo-andar.gif" width="420" alt="The lid rises, the second floor comes down onto the first and the lid goes back on"></a></p>

Take off the lid, lower the new floor, plug in one connector, pass the tubes and put the lid back. The cable goes up the middle of the tower, and every floor is wired the same way.

## What it has

- **1 to 10 flavors per floor**, on up to three floors
- **One motor per floor**, plus one that turns all the towers
- **An infrared sensor on the tower**, which notices lost steps and corrects them before pouring
- **Bottle tags**, optional: a resistor under each bottle tells the machine which flavor is there
- **Rails and channels** for the tubes and wires
- **The supply outside**, in a small printed box. Only a 12 V cable with a round plug goes to the machine. The cup and the bottles sit right on the table. Want it all in one piece? There is a [version with the supply inside](#supply-outside-or-inside)
- **A modular circuit:** boards, motors and sensors are joined by plugs, with no soldering inside the machine
- **One ESP32** and common DRV8825 drivers
- **No rails or special bearings:** just one 608 per pump
- **Only 29 screws on the first floor**, counting the four of the supply box, and 18 on each extra one. The pumps click together
- **Printed in PETG** on an Ender 3, one color per part
- **A safety loop** that is meant to stop the motors when the lid opens, and a **peek clip** to watch the tower turn with the lid off

One floor with 10 pumps costs **about €206** if you buy everything, in whole packs and before shipping. Filament is nearly a third of that, because it takes four spools, one per color. Prices are from December 28, 2026, and some are estimates. You can start with two or three pumps: the [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=en) page redoes the sums for your size and downloads the shopping list as a spreadsheet, with links to the shops.

| Two floors | A single floor | Back |
|---|---|---|
| ![Two-floor machine](docs/img/maquina.png) | ![A single floor](docs/img/um-andar.png) | ![Back of the machine](docs/img/costas.png) |

## Supply outside or inside

It is the same machine in two versions. Pick one before you print:

| Supply outside (current) | Supply inside |
|---|---|
| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=9&lang=en"><img src="versoes/9-sem-rodape/foto.png" width="380" alt="Two-floor machine with its supply in a box beside it"></a> | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=en"><img src="versoes/7-jardim-em-andares/foto.png" width="380" alt="Two-floor machine with its supply in the plinth"></a> |
| The 230 V stays in a small box, away from the bottles. The machine is 28 mm lower. | A single piece on the counter, with the supply in a plinth. Takes a cup up to 160 mm tall. |
| [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=9&lang=en) · [Cables](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=fora&lang=en) · [Shopping](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=fora&lang=en) · [Assembly](docs/assembly.md) | [3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=en) · [Cables](https://evon09.github.io/Drink-Ai/docs/circuito.html?fonte=dentro&lang=en) · [Shopping](https://evon09.github.io/Drink-Ai/docs/materiais.html?fonte=dentro&lang=en) · [Assembly](versoes/7-jardim-em-andares/README.md) |

If in doubt, choose the one outside: if a bottle leaks, the water falls away from the 230 V.

## Your colors, your lid

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?cores=pb&lang=en"><img src="docs/img/cores.png" width="760" alt="The machine in four palettes: original, black and white, sakura and wood"></a></p>

The [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en) has eight ready-made palettes, including a black and white one, and lets you pick your own. Each part uses a single color, so any palette prints on an ordinary printer, with one roll per color.

<p align="center"><a href="3d/tampas"><img src="docs/img/tampas.png" width="760" alt="Nine lids: dunes, bubbles, koi, lotus, waves, hills, kumiko, clouds and fireflies"></a></p>

The top lid swaps too: there are [nine designs](3d/tampas) without the stones. The ornaments are separate parts, held by printed screws, with no glue.

The ninth, [Fireflies](https://evon09.github.io/Drink-Ai/docs/modelo.html?tampa=vagalumes&lang=en), is optional and lights up: an LED strip glows in the pebble above the pump that is pouring, in the color of the flavor. It uses wires that already climb the tower, and works with one or two floors.

## Want to spend less?

<img src="versoes/8-baixo-custo/foto.png" align="right" width="260" alt="Round machine with eight bottles around it">

The [low-cost version](versoes/8-baixo-custo) serves eight flavors with **a single motor**, reused water bottles and one roll of filament. Buying everything, it costs **about €76**. It does not stack, and the program that picks the flavor does not exist yet.

[Spin in 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=en) · [Step-by-step assembly](versoes/8-baixo-custo/assembly.md)

<br clear="right">

## The app

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/app.html?lang=en"><img src="docs/img/app.png" width="720" alt="Three app screens: home, a request for a drink that tastes like tacos, and party mode"></a></p>

Tap through the [prototype](https://evon09.github.io/Drink-Ai/docs/app.html?lang=en). It does not talk to the machine yet.

- **Ask:** type "I want a drink that tastes like tacos", and it builds a mix from what is in the bottles
- **Ready flavors** and **Manual**, with the ml of each flavor
- **Party:** you say how many flavors, and it draws them
- **Bottles, cleaning, favorites and settings**, in English and Portuguese

## The new parts

| Tower sensor | Bottle tag | Channels |
|---|---|---|
| ![The tower from below, with the sensor](docs/img/coroa.png) | ![Bottle, tag, reader and pad taken apart](docs/img/etiqueta.png) | ![Tubes and wires on the base floor](docs/img/canaletas.png) |
| Six teeth and six gaps. The signal flips just before each stop, and the tower corrects itself. | The bottle touches two copper rings to the reader. | Each tube has its own lane, and the tag wires have a groove. |

## In a VR headset

Open the [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en) in the headset's own browser and tap **Enter VR**, or **Place in my room** to see the machine on your counter. It shows up at real size, and you can take it apart with your hands.

## The circuit

<p align="center"><a href="https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en"><img src="docs/img/guia-3d.gif" width="560" alt="One wire at a time lights up on the board, with the pin and hole at each end. Click to open the guide"></a></p>

The [3D guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en) shows the build part by part and cable by cable, from the bare perfboard to the last check:

- **Step by step:** 42 steps, plus 15 if you want the second floor, the bottle tags and the light lid. It starts with cutting the boards, soldering the sockets and crimping the plugs
- **Wire by wire:** the board becomes a map, with letters for columns and numbers for rows. Every wire shows the pin and the hole it leaves from and the ones it reaches, on both sides of the board. The tracks and the jumpers show up hole by hole, on the solder side
- **Parts:** what each one is, what it is for and what happens if it goes wrong
- **Real photos:** hover over a part, or tap it, to see what it looks like in real life
- **See it work:** pick a pump and follow the signals until the drink pours
- **Schematic:** every wire on one page, also below

![Wiring diagram](docs/wiring.svg)

Before you connect anything:

- **Unplug it** to touch the plugs and to add or remove a floor.
- **There is 230 V in the supply box.** Four screws keep it closed, and the earth wire is mandatory. Ask an electrician to check that part before you power it.
- **Set the drivers** to 0.50 V before connecting the motors. A hot motor softens the plastic.
- **Get a second opinion:** the circuit has not been tested yet. Show it to someone who knows electronics before you power it.

## Build your own

| I want to... | Go to |
|---|---|
| Know what to buy and how much tube each flavor needs | [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=en) |
| See the parts, the pins and what to watch out for | [Parts and wiring](docs/parts-and-wiring.md) |
| Build it step by step | [Assembly](docs/assembly.md) |
| Test each part as I connect it | [Test sketches](codigo) for the Arduino IDE |
| Print it | [3d](3d): ready-made `.3mf` plates and single parts in [3d/stl](3d/stl) |
| Reprint a part that broke | [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en): click the part and download just its file |
| Try the screens | [App](https://evon09.github.io/Drink-Ai/docs/app.html?lang=en) |
| Connect the cables step by step | [3D circuit guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en) |
| See the other designs | [Gallery](https://evon09.github.io/Drink-Ai/versoes/?lang=en), or the [versoes](versoes) folder |

**Start with one pump.** Print the [test pump](3d/uma-bomba-de-teste.3mf) and see if it draws water before you print the rest.

The site also works offline: download everything from **Code > Download ZIP** and double-click `index.html`. Only the VR mode needs the internet address.

## What is left

- [x] Design the pumps, the tower and the floors
- [x] Design the circuit
- [x] Write a [test sketch](codigo) for each step
- [x] Put the model in 3D and VR
- [x] Design the app screens
- [x] Print one pump of the first version and see it move water
- [ ] Print one pump of this model and measure the ml per turn
- [ ] Print and build one floor
- [ ] Build the second floor
- [ ] Test the tower sensor and the tags for real
- [ ] Connect the app to the machine and to the AI

## Help wanted

Open an [issue](https://github.com/Evon09/Drink-Ai/issues) in English or Portuguese. What helps most right now:

- **Pumps.** Print one and tell us if it draws water, and how many ml it gives per turn.
- **Circuit review.** Above all the lid loop, which cuts the EN of every driver.

## How the design changed

Click a version to spin it in 3D.

| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=1&lang=en"><img src="versoes/1-fuso-e-carrinho/foto.png" width="200" alt="Leadscrew and carriage"></a><br>1. Leadscrew and carriage | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=2&lang=en"><img src="versoes/2-casca-branca/foto.png" width="200" alt="White shell"></a><br>2. White shell | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=3&lang=en"><img src="versoes/3-jardim-zen/foto.png" width="200" alt="Zen garden"></a><br>3. Zen garden | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=4&lang=en"><img src="versoes/4-riacho/foto.png" width="200" alt="Stream"></a><br>4. Stream |
|---|---|---|---|
| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=5&lang=en"><img src="versoes/5-pedras-independentes/foto.png" width="200" alt="Independent stones"></a><br>5. Independent stones | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=6&lang=en"><img src="versoes/6-jardim-com-fuso/foto.png" width="200" alt="Garden with a leadscrew"></a><br>6. Garden with a leadscrew | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=7&lang=en"><img src="versoes/7-jardim-em-andares/foto.png" width="200" alt="Stacked garden, supply inside"></a><br>7. Stacked garden, supply inside | <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=en"><img src="versoes/8-baixo-custo/foto.png" width="200" alt="Low cost"></a><br>8. Low cost |
| <a href="https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en"><img src="versoes/9-sem-rodape/foto.png" width="200" alt="Stacked garden, supply outside (current)"></a><br>9. Stacked garden, supply outside (current) | | | |

All nine versions are kept in [versoes](versoes), with their print files.

## License

[MIT](LICENSE). You can use, change and share the code, the 3D files and the circuit, as long as you keep the copyright notice.

A personal project, made with help from Claude. The 3D viewer uses [three.js](https://threejs.org), under the MIT license.

The component photos are not covered by the MIT license. Each one has its own author and free license, listed in [docs/fotos.js](docs/fotos.js) and shown next to the photo in the guide.

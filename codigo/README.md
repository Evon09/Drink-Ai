**English** · [Português](README.pt.md)

# Test sketches

One sketch for each build step, from the bare ESP32 to the complete machine. Connect one thing, upload its test, and only move on when it works. The result shows up in the serial monitor. The messages and comments are in Portuguese.

> [!WARNING]
> They all compile, but they have not run on the assembled machine. The library also went through a [computer simulation](simulacao/simula.cpp). If something does not match the table, open an [issue](https://github.com/Evon09/Drink-Ai/issues).

## Set up the Arduino IDE

1. Download this repository from **Code > Download ZIP** and unzip it.
2. In **File > Preferences > Sketchbook location**, choose the `codigo` folder. Write down the old path so you can go back later. This is how it finds the tests and the `DrinkAi` library.
3. In **Tools > Board > Boards Manager**, search for `esp32` and install the one by **Espressif Systems**. The tests were compiled with version 3.3.7.
4. In **Tools > Board**, choose **ESP32 Dev Module**.

Open the test from **File > Sketchbook**, click **Upload** and open the **Serial Monitor** at **115200**, with **New Line**. If it does not upload, hold BOOT until it starts.

> [!IMPORTANT]
> Do not plug in the USB cable while the 12 V supply is on: the converter and the USB would fight over the 5 V. To test with the motors, take the 5 V jumper off the main board.

## The lids cut the motors

The wire that enables the drivers (EN) runs through the shell switch and the top switch. With either one open, no motor turns: it keeps hands away from the moving blade, and it works even if the program hangs. On the bench, without the shell and the pond, close the path with two jumpers:

| Where | Tests |
|---|---|
| On the **CASCA** (shell) plug of the main board | 2, 3, 4, 6 and 10 |
| Between **LOOP** (LAÇO) and **EN**, ways 8 and 9: on the ANDARES (floors) plug of the main board, or on the waiting socket at the top of the neck if the cable is already connected | 2, 3, 4, 6 and 10 |

Remove both when you fit the shell and the pond. Once the machine is built, to look inside while it runs, use the [look-inside clip](../3d/README.md) in place of the pond.

In any test, type `p` and Enter to stop midway.

## The tests

| Test | What to connect | What should happen | If it goes wrong |
|---|---|---|---|
| [01-esp](01-esp/01-esp.ino) | Just the ESP32 | The LED blinks and the monitor shows the chip | No LED on GPIO 2: carry on, some boards do not have one |
| [02-motor](02-motor/02-motor.ino) | One DRV8825 and one motor: STEP 19, DIR 18, RST and SLP on 3V3 | One turn each way, without shaking | Does not move on the main board: the two jumpers are missing. Shakes: motor pairs swapped. Weak: trimpot at 0.50 V |
| [03-bomba](03-bomba/03-bomba.ino) | The same, with the blade in a pump and a scale | 20 turns give about 5 g of water | Does not draw: rollers 0.2 mm larger. Write the value in `ML_POR_VOLTA` |
| [04-lamina](04-lamina/04-lamina.ino) | Floor 1 driver and sensor, with the tower on the bench | The blade always stops in the same position | "Tampa aberta" (lid open): the two jumpers are missing. "Não viu o ima" (magnet not seen): wrong pole or 10 kΩ resistor |
| [05-chaves](05-chaves/05-chaves.ino) | The switches and the lid loop | Opening a lid shows "ABERTO" (open) | Always open: 4.7 kΩ resistor on EN, or the switch on the wrong contact |
| [06-torre](06-torre/06-torre.ino) | The tower on the base, **without the pumps** | Goes from 1 to 10 and stops straight at each slot | Runs away from the switch: `TORRE_INVERTE`. Stops crooked: `TORRE_ZERO` |
| [07-um-andar](07-um-andar/07-um-andar.ino) | A complete floor, with water | `3 5` gives 5 ml from pump 3. The first dose fills the tube and comes out short | Wrong dose: repeat test 3. "Não girou" (did not turn) or "perdeu passo" (lost steps): the pump is too stiff or the driver too weak |
| [08-dois-andares](08-dois-andares/08-dois-andares.ino) | The second floor, with `ANDARES` set to 2 | Two flavors pour at the same time | Only one turns: a badly pressed ANDARES cable, or STEP A and STEP B swapped on the floor board |
| [09-maquina-completa](09-maquina-completa/09-maquina-completa.ino) | Everything | Type `encher` (fill) once, pick a recipe in the monitor and drink | Go back to the test of the part that failed |
| [10-sensor-torre](10-sensor-torre/10-sensor-torre.ino) | The infrared sensor, with the tower on the base and **without the pumps**. Do it right after test 6 | It tells you the numbers to put in `ajustes.h`, and the tower finds its place at all ten stops | Too many or too few flips: adjust the HW-201 trimpot, or move wires away from its lamps |
| [11-etiquetas](11-etiquetas/11-etiquetas.ino) | The reader board and a tagged bottle (optional) | The monitor names the flavor when you place the bottle, and "sem frasco" (no bottle) when you take it away | Always "sem frasco": the tongue does not touch the copper. Fault: shorted or wet |
| [12-luzes](12-luzes/12-luzes.ino) | The Fireflies lid, with `LUZES` set to 1 (optional) | `4` lights the pebble of pump 4, and `passeio` (a stroll) sends the light around | Nothing lights: diode backward or a contact on the wrong pin. Only the first one: strip the wrong way round. Counts backward: `LUZES_INVERTE` |

## Settings

Everything that changes from one machine to another is in [ajustes.h](libraries/DrinkAi/src/ajustes.h): number of floors (`ANDARES`), ml per turn, speeds and the home offset. Change it once and it applies to every test.

## How the machine moves

- **At power-up it does not know where the blade is.** So it lines up the blade of each floor with the hall sensor, and only then turns the tower to the home switch. The tower does not turn with a crooked blade.
- **From one pump to the next** is 30°, or 1600 microsteps. It always arrives from the same side, so the gear play does not count.
- **The dose moves in half turns** of the pump, about 0.125 ml each, so the blade ends in the slot.
- **While lining up, the pump under the blade turns a little.** Leave a cup on the tray.
- **If someone opens the lid midway**, the motors lose power at once. The program notices within about 30 ms and stops counting. Closing the lid does not start anything by itself: you have to ask it to line up and home again.
- **Every dose is checked.** The two blade magnets pass the sensor on each turn. If they do not show up on time, the program says the dose did not come out, instead of pretending it did.
- **An empty tube swallows the first dose**, up to 3 ml. So test 9 remembers which tubes are full and asks for `encher` (fill) first.

## The tower sensor

It comes switched off. Pass test 10, write down the numbers it shows and set `TORRE_SENSOR` to 1. From then on the tower counts the signal flips, uses the last one before each pump to correct its position and, if it loses count, goes home and tries again. If it fails twice, it stops and says so.

In the simulation, with steps lost on purpose, the tower without the sensor got many stops wrong. With the sensor it either arrived right or stopped with a warning. This has not been tested on a real board yet.

## The lid lights

They are optional, belong to the [Fireflies](../3d/tampas) lid, and come switched off. Build it with the [3D guide](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en#passo-fita), set `LUZES` to 1 and run test 12. From then on tests 7, 8 and 9 light the pebble of the chosen pump.

| In `ajustes.h` | What it does |
|---|---|
| `LUZES_CORES_1` and `LUZES_CORES_2` | The color of each pump, on floors 1 and 2. Use the color of its flavor |
| `LUZES_BRILHO` | Brightness, 0 to 255 |
| `LUZES_MAX_MA` | Current limit of the strip. Leave it at 250: the cable and the converter were not planned for more |
| `LUZES_INVERTE` | 1 if pump 1 lights up in place of pump 10 |

In test 12, type `1` to `10`, `passeio` (stroll), `branco` (white), `festa` (party), `erro` (error) or `apaga` (off). With `branco`, measure the voltage on the strip: 3.7 to 4.3 V.

- **Only with one or two floors.** The lights use the STEP wire of the floor that is not there: GPIO 17 with one floor, GPIO 16 with two. With three, the program does not compile and says why.
- **At power-up** they may flash random colors for a moment, until the program takes over.

In a computer simulation, every pump lit the right pebble, with one and with two floors. This has not been tested on a real strip yet.

## What is missing

Test 9 is simple on purpose: the recipes are in the code and you choose them in the serial monitor. The [app](https://evon09.github.io/Drink-Ai/docs/app.html?lang=en) already has its screens, but it does not talk to the machine yet.

**English** · [Português](projeto.md)

# Parts and wiring

One ESP32, one motor that turns the tower and one pump motor per floor. Each flavor has its own printed peristaltic pump and its own 250 ml bottle.

It has not been built or tested yet.

**Interactive circuit:** open [circuito.html](https://evon09.github.io/Drink-Ai/docs/circuito.html?lang=en) and click any wire.

## How it works

1. In the middle of each floor there is a tower with a motor facing down. A blade goes on its shaft.
2. Up to 10 pumps sit around it, each with a slot on top. When all the slots are lined up, the blade passes through them as the tower turns.
3. The tower stops over the pump you chose and the blade turns it. The rollers squeeze the tube and push the flavor to the cup.
4. The towers of all the floors lock together with a claw, so one motor turns them all.

The blade always ends lined up with the slot. That is why the dose moves in half turns, about 0.125 ml each.

## Parts for one floor with 10 pumps

**For another size:** the [Materials](https://evon09.github.io/Drink-Ai/docs/materiais.html?lang=en) page redoes the list for the floors and pumps you pick.

| Part | Qty | Approx. € |
|---|---|---|
| NEMA17 motor (the design uses the JOY-IT NEMA17-04, 1.68 A) | 2 | 24 |
| ESP32 DevKit board, with a **WROOM** module | 1 | 6 |
| DRV8825 driver | 2 | 5 |
| 12 V 5 A supply, 5.5 × 2.1 mm plug, and a female jack lead | 1 | 12 |
| 12 V to 5 V converter, 1 A or more | 1 | 2 |
| 7 × 9 cm perfboard, to cut both small boards from | 1 | 1 |
| A3144 hall sensor, two 5 × 2 mm magnets, 3 KW12-3 microswitches, resistors and two 100 µF, 35 V capacitors | | 3 |
| HW-201 infrared module, with three wires | 1 | 1 |
| 608 bearing | 10 | 5 |
| Food-grade silicone tube, 2 mm inside and 4 mm outside | 10 m | 9 |
| 250 ml PET bottle, food grade, up to 62 mm in diameter | 10 | 10 |
| M3 screws | 26 | 2 |
| 22 and 26 AWG wire, 6 rubber feet, white grease, glue, heat-shrink and black electrical tape | | 10 |
| PETG filament, about 1.7 kg plus waste | 1.9 kg | 34 |
| **Total** | | **124** |

The prices are estimates and have not been checked shop by shop. You can start with 2 or 3 pumps and add the rest later.

**Each extra floor:** 1 NEMA17, 1 DRV8825 with its capacitor, 1 hall sensor, 2 magnets, 1 pair of 10-way JST-XH connectors, and what its pumps need (bearing, tube and bottle).

### Bottle tags (optional)

Each bottle carries a resistor of a different value underneath. When you place the bottle, the machine reads the resistor and knows which flavor is there, or that the spot is empty. Without the tags everything works the same, and you tell the app what is in each spot.

| Part | Qty | Approx. € |
|---|---|---|
| CD74HC4067 board, 16 channels | 1 per floor | 2 |
| 5 mm copper tape, with conductive glue | 1 roll | 3 |
| 1% resistors, one value per flavor | 1 kit | 4 |
| Thin wire, 28 AWG | 5 m | 2 |

The values are 680 Ω, 1 k, 1.5 k, 2.2 k, 3.3 k, 4.7 k, 6.8 k, 10 k, 15 k, 22 k, 33 k and 47 kΩ. That makes 12 different flavors. Two bottles of the same flavor can share a value.

### M3 screws

One floor takes 26 and each extra floor takes 18. The pumps take none: they click together.

| Type | One floor | Each extra floor |
|---|---|---|
| Countersunk × 8 | 14 | 10 |
| Countersunk × 10 | 6 | 4 |
| Socket head × 8 | 2 |  |
| Socket head × 16 | 3 | 3 |
| Grub screw × 5 | 1 | 1 |

### How much tube to buy

Each flavor uses a single piece of tube with no joints, from the bottom of the bottle to the spout. The lengths come from the model, and the cuts already include about 20% to spare.

| Pump | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| First floor, cut in cm | 80 | 80 | 90 | 95 | 95 | 100 | 95 | 90 | 85 | 80 |
| Second floor, cut in cm | 65 | 65 | 75 | 80 | 80 | 85 | 80 | 80 | 70 | 65 |
| Third floor, cut in cm | 80 | 85 | 90 | 95 | 100 | 100 | 100 | 95 | 85 | 85 |

- **One floor with 10 pumps:** 8.9 m. Buy 10 m.
- **The machine in the model, with 14 pumps:** 11.6 m. Buy 12 m.
- **Two full floors:** 16.4 m. Buy 17 m.
- **Three full floors:** 25.5 m. Buy 26 m.

The model draws all of the first floor and pumps 1, 2, 9 and 10 of the second. The other lengths are by comparison.

## Size

| | One floor | Two floors |
|---|---|---|
| Width × depth | 34 × 35 cm | 34 × 35 cm |
| Height, with the stones | about 19 cm | about 33 cm |
| Flavors | 10 | 20 |
| Filament | about 1.7 kg | about 3 kg, with 14 pumps |

**Limit: three floors.** With three, stand it against a wall and tie the top to it, because it becomes easy to tip over. The connector, the supply and the 32 nozzle holes also stop at three.

## Wiring

![Wiring](wiring.svg)

| Signal | GPIO | Goes to |
|---|---|---|
| Tower STEP | 19 | tower driver |
| Tower DIR | 18 | tower driver |
| Pump STEP, floors 1, 2 and 3 | 26, 17, 16 | each floor driver |
| Pump DIR | 25 | every floor driver |
| Hall sensor, floors 1, 2 and 3 | 32, 35, 23 | each with 10 kΩ to 3V3 |
| Tower infrared sensor | 36 | OUT of the HW-201 module, directly |
| Tags: S0, S1, S2, S3 | 13, 14, 21, 22 | every floor reader |
| Tags: SIG | 34 | every floor reader, with a single 10 kΩ to 3V3 |
| Tags: EN, floors 1, 2 and 3 | 4, 5, 15 | that floor's reader, with 10 kΩ to 3V3 |
| Home switch | 33 | microswitch and GND |
| Lid loop | 27 | shell switch, connectors, top switch and EN |

- **EN:** joins every driver, with 4.7 kΩ to 3V3. Each DRV8825 already pulls this pin down a little, so a larger resistor leaves the signal at the limit with three floors.
- **Supply:** it stays on the table behind the machine, so mains power never gets near the water. The plug is 5.5 × 2.1 mm. Check on its label that the center is positive. The model draws a 110 × 50 × 32 mm brick, but any size works.
- **Drivers:** they are all the same, one DRV8825 with a capacitor per motor. The tower one sits on the main board, and each floor has its own on a small board next to the motor.
- **Driver mode:** RST, SLP and M2 at a high level give 1/16 steps. Use 3V3 for the tower driver and 5 V for the floor ones.
- **Tower sensor:** VCC to 3V3, **never 5 V**, and GND. It needs no resistor: the module has its own.
- **Tag reader:** power it from 3V3, never 5 V, because its reading goes straight to the ESP32.
- **Current:** set the trimpot to 0.50 V, about 1.0 A per motor. More than that heats the motor and can soften the PETG.

![Three identical drivers, the main board and the supply](img/eletronica.png)

### Connector between floors

Ten ways, in this order: 12 V, GND, 5 V, LOOP, EN, DIR, STEP A, STEP B, HALL A, HALL B. Each floor uses STEP A and HALL A, and passes the B lines up as A. That way every floor is wired the same.

The tags use a separate flat cable with 9 wires, down the inside of the bamboo: 3V3, GND, S0, S1, S2, S3, SIG, EN A, EN B.

### How the tower notices lost steps

The bushing under the tower carries a wheel with six teeth and six gaps, 30° each. The HW-201 module stands in the well, facing it: its light turns on at a tooth and off at a gap. An edge passes 8° before every stop, so the signal flips just before each pump.

1. The tower counts the flips as it turns. If one is missing, it goes back to the home switch and tries again.
2. Near the pump it slows down and looks for the last flip. That tells it where the tower really is.
3. It moves the last 8° and checks the signal. Only then does the pump turn. If it fails twice, the machine stops and says so.

The sensor does **not prevent** lost steps: it finds and corrects them. It only misses the last 8°, which the tower covers slowly. One is enough, because the towers of all floors turn together. If everything fails, an end stop on the table holds the tower before it touches the shell. The pumps already had the hall sensor for this.

### Where the wires and tubes run

![Tubes and wires in place, without the shell](img/tubos.png)

- **Wires:** the 10-way cable goes up the hollow center of the tower, so it turns with the tower and does not wind up. On each floor a branch leaves through the window in the neck to the driver, next to the motor.
- **In the well:** leave a loose loop under the bushing. That is the only place where the wires twist, by 270° at most.
- **Tag wires:** they leave each reader through a channel in the pad, run in a groove in the base floor and climb snap-in raceways to the reader board, in the well.
- **Hoses:** each one is a single piece from bottle to spout. It comes down from the bottle in a rail outside the shell, enters the pump, goes around the rotor and leaves underneath. There are no joints or fittings. The pump cover locks the hose at the way in and the way out, so the rollers cannot drag it. Then it lies in one lane of the floor combs, half on each side, and goes up inside the bamboo to the spout. None passes near the tower.
- **Bends:** the tightest ones have a radius of about 5.5 mm, where the hose enters the pump and at the top of the rail. If yours kinks there, leave a little more slack.

![Tubes and wires on the base floor](img/canaletas.png)

## Watch out

- **Unplug it** before opening it, before connecting any wire, and before adding or removing a floor.
- **The lid loop is a help, not a guarantee.** It does not notice a middle shell that was unscrewed and lifted together with everything above it.
- **Do not lift the machine by the bottle pads.** In the simulation, a pad fell below the margin we want when pulled with 53 N. Lift it by the base of the lower floor, without the bottles.
- **Food:** only the tube and the bottle touch the flavor. Use food-grade ones and wash them at every change.
- **Get a second opinion:** show the circuit to someone who knows electronics before you power it.

## What is still assumed

The model assumes a motor with a 40 mm body and a 22 mm shaft, and a 60 × 130 mm bottle. Measure yours before printing. The 0.25 ml per turn is also a calculation: [test 3](../codigo) shows the real value. The HW-201 rails assume a 32 × 14 mm board, up to 15 mm wide and 2 mm thick, with the 5 mm lamps side by side at one end. Check yours before printing the base.

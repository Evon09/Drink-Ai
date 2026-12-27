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

| Part | Qty | Approx. € |
|---|---|---|
| NEMA17 motor (the design uses the JOY-IT NEMA17-04, 1.68 A) | 2 | 24 |
| ESP32 DevKit board, with a **WROOM** module | 1 | 6 |
| DRV8825 driver | 2 | 5 |
| 12 V 5 A supply, 5.5 × 2.1 mm plug, and a female jack lead | 1 | 12 |
| 12 V to 5 V converter, 1 A or more | 1 | 2 |
| A3144 hall sensor, two 5 × 2 mm magnets, 3 KW12-3 microswitches, resistors and two 100 µF, 35 V capacitors | | 5 |
| 608 bearing | 10 | 5 |
| Food-grade silicone tube, 2 mm inside and 4 mm outside | 10 m | 9 |
| 250 ml PET bottle, food grade, up to 62 mm in diameter | 10 | 10 |
| M3 screws | 26 | 2 |
| PETG filament, about 1.7 kg plus waste | 2 kg | 36 |
| **Total** | | **116** |

The prices are estimates and have not been checked shop by shop. You can start with 2 or 3 pumps and add the rest later.

**Each extra floor:** 1 NEMA17, 1 DRV8825 with its capacitor, 1 hall sensor, 2 magnets, 1 pair of 10-way JST-XH connectors, and what its pumps need (bearing, tube and bottle).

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

Each flavor uses a single piece of tube, from the bottom of the bottle to the spout. The lengths come from the model, and the cuts already include about 20% to spare.

| Pump | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| First floor, cut in cm | 80 | 80 | 90 | 95 | 95 | 100 | 95 | 90 | 85 | 80 |
| Second floor, cut in cm | 65 | 65 | 75 | 80 | 80 | 85 | 80 | 80 | 70 | 65 |

- **One floor with 10 pumps:** 8.9 m. Buy 10 m.
- **The machine in the model, with 14 pumps:** 11.6 m. Buy 12 m.
- **Two full floors:** 16.4 m. Buy 20 m.

On the second floor, the lengths for pumps 3 to 8 are worked out from the first one: the model only draws the other four.

## Size

| | One floor | Two floors |
|---|---|---|
| Width × depth | 34 × 35 cm | 34 × 35 cm |
| Height, with the stones | about 19 cm | about 33 cm |
| Flavors | 10 | 20 |
| Filament | about 1.7 kg | about 2.7 kg, with 14 pumps |

**Limit: three floors.** With three, stand it against a wall and tie the top to it, because it becomes easy to tip over. The connector, the supply and the 32 nozzle holes also stop at three.

## Wiring

![Wiring](wiring.svg)

| Signal | GPIO | Goes to |
|---|---|---|
| Tower STEP | 19 | tower driver |
| Tower DIR | 18 | tower driver |
| Pump STEP, floors 1, 2 and 3 | 26, 17, 16 | each floor driver |
| Pump DIR | 25 | every floor driver |
| Hall sensor, floors 1, 2 and 3 | 32, 35, 34 | each with 10 kΩ to 3V3 |
| Home switch | 33 | microswitch and GND |
| Lid loop | 27 | shell switch, connectors, top switch and EN |

- **EN:** joins every driver, with 4.7 kΩ to 3V3. Each DRV8825 already pulls this pin down a little, so a larger resistor leaves the signal at the limit with three floors.
- **Drivers:** RST, SLP and M2 at a high level give 1/16 steps. Use 3V3 for the tower driver and 5 V for the floor ones.
- **Current:** set the trimpot to 0.50 V, about 1.0 A per motor. More than that heats the motor and can soften the PETG.

### Connector between floors

Ten ways, in this order: 12 V, GND, 5 V, LOOP, EN, DIR, STEP A, STEP B, HALL A, HALL B. Each floor uses STEP A and HALL A, and passes the B lines up as A. That way every floor is wired the same.

### Where the wires and tubes run

![Tubes and wires in place, without the shell](img/tubos.png)

- **Wires:** the 10-way cable goes up the hollow center of the tower, so it turns with the tower and does not wind up. On each floor a branch leaves through the window in the neck to the driver, next to the motor.
- **In the well:** leave a loose loop under the bushing. That is the only place where the wires twist, by 270° at most.
- **Tubes:** they come down from the bottle to the pump outside the shell. Then they run under the pumps, half on each side, and go up inside the bamboo to the spout. None passes near the tower.
- **Bends:** the tightest one has a radius of about 6 mm, where the tube leaves the pump. If your tube kinks there, leave a little more slack.

## Watch out

- **Unplug it** before opening it, before connecting any wire, and before adding or removing a floor.
- **The lid loop is a help, not a guarantee.** It does not notice a middle shell that was unscrewed and lifted together with everything above it.
- **Do not lift the machine by the bottle pads.** In the simulation, a pad fell below the margin we want when pulled with 53 N. Lift it by the base of the lower floor, without the bottles.
- **Food:** only the tube and the bottle touch the flavor. Use food-grade ones and wash them at every change.
- **Get a second opinion:** show the circuit to someone who knows electronics before you power it.

## What is still assumed

The model assumes a motor with a 40 mm body and a 22 mm shaft, and a 60 × 130 mm bottle. Measure yours before printing. The 0.25 ml per turn is also a calculation: [test 3](../codigo) shows the real value.

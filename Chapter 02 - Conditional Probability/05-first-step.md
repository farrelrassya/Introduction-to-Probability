[Chapter guide](README.md) · [← Independence](04-independence.md) · **05 of 06** · [Next · Pitfalls →](06-pitfalls.md)

# Which question would make the problem easier?

You've picked a door on a game show. Before you decide whether to switch, it would help to know where the car is. That's the one thing the host won't tell you.

You can still use that question. Imagine the car behind each door in turn and work out what switching would do. Then average your answers using the chances of the three locations.

## 2.7 Conditioning as a problem-solving tool

A useful way to split a problem into cases is to look for a fact that would make the calculation easier if you knew it. You need to know how likely each case is, and every possible outcome should fit exactly one case. The law of total probability then combines the answers.

Sometimes the fact you want is a hidden choice, like the car's location. In a game that could last for hundreds of rounds, you might only need to know who wins the first round.

### 2.7.1 Conditioning on what you wish you knew

#### Monty Hall · Example 2.7.1

One of three doors hides a car. The other two hide goats. Each door has probability $1/3$ of hiding the car, and you have no inside information. You pick a door. Monty opens another one to reveal a goat, then offers you the chance to switch to the other closed door. You keep whatever is behind your final choice.

Before you decide, check how Monty plays.

- He knows where the car is and always opens an unchosen door with a goat behind it.
- If he can open either of two doors, he picks each with probability $1/2$.
- He offers you the switch every time.

Call your pick door 1. Under these rules we can rename the doors without changing any probabilities. Let $C_i$ mean the car is behind door $i$. Suppose you decide in advance to switch every time. How often will you win?

| Car location | Which door can Monty open? | What do you get if you switch? |
|---|---|---|
| Door 1 | Either 2 or 3 | A goat |
| Door 2 | Only 3 | The car |
| Door 3 | Only 2 | The car |

If you picked a goat, Monty has to reveal the other goat. Switching then gets you the car. The only way to lose by switching is to pick the car in the first place.

Let $W$ mean switching wins. The car locations all carry weight $1/3$. In the first row, $P(W\mid C_1)=0$. In each of the other two rows the conditional chance of winning is 1.

$$
P(W)=\sum_{i=1}^{3}P(W\mid C_i)P(C_i)
=0\cdot\frac13+1\cdot\frac13+1\cdot\frac13=\frac23.
$$

Staying wins just in the first row, with probability $1/3$. In 1,000 games you'd expect about 333 correct first picks. Those are the games you lose if you always switch. You'd win the other 667 or so.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.5.png" width="1010" alt="With door 1 chosen, the tree branches into three car locations. Two paths starting with the car at door 1 end in goats and each has probability one sixth. The other two paths end in cars and each has probability one third."></p>

<p align="center"><em>Multiply the probabilities along each path. The four prizes on the right have different chances.</em></p>

Read the tree from left to right (figure 2.5). In the top branch the car is behind door 1, so Monty gets to choose between two goats. He opens each door half the time. That splits the $1/3$ chance of a correct first pick into two paths of probability $(1/3)(1/2)=1/6$ each.

In each lower branch, Monty has only one legal move. The second step has probability 1, so each path to the car carries the full $(1/3)(1)=1/3$. Counting the pictures on the right would give you two goats and two cars, but the paths to the cars each have twice the weight.

#### Monty opens door 2

At the moment you decide, you know which door Monty opened. Does that extra information change the chance of winning if you switch?

Let $M_2$ mean Monty opens door 2. In the tree, find the paths that go through that door. The top path ends in a goat and has probability $1/6$. The bottom path ends in the car and has probability $1/3$. The two middle paths go through door 3, so leave them out.

$$
P(M_2)=\frac16+\frac13=\frac12.
$$

The winning path accounts for $1/3$ of all games. We want its share of the games where Monty opened door 2.

$$
P(W\mid M_2)=\frac{P(W,M_2)}{P(M_2)}=\frac{1/3}{1/2}=\frac23.
$$

You can also use Bayes' rule to check your original pick. If the car is behind door 1, Monty opens door 2 half the time.

$$
P(C_1\mid M_2)=\frac{P(M_2\mid C_1)P(C_1)}{P(M_2)}
=\frac{(1/2)(1/3)}{1/2}=\frac13.
$$

Door 2 holds a goat. That leaves probability $1-1/3=2/3$ for the car behind door 3. You should switch.

What if he opens door 3? With a fair choice between goats, exchanging the labels 2 and 3 leaves the rules unchanged. So $P(W\mid M_2)$ and $P(W\mid M_3)$ have the same value, say $x$. Total probability gives a short way to find it.

$$
\frac23=P(W)=xP(M_2)+xP(M_3)=x[P(M_2)+P(M_3)]=x.
$$

#### Why two closed doors can have different chances

If the car is behind your door, Monty could show you either goat. If the car is behind the other closed door, he has to show you the particular goat you saw. Observing door 2 open is twice as likely with the car behind door 3 as behind door 1. Counting the two closed doors as equally likely would miss that difference.

The book describes the objections Marilyn vos Savant received when she explained the switching strategy in her magazine column. Try a bigger game if the two doors still look like a tie.

Imagine a million doors and one car. You choose a door, then Monty opens 999,998 other doors, all with goats behind them. To win by staying, you had to find the car on your very first try. To win by switching, you only had to miss it.

$$
P(\text{win by staying})=\frac{1}{1000000},\qquad
P(\text{win by switching})=\frac{999999}{1000000}.
$$

#### What if Monty has a favorite door?

Suppose Monty still shows a goat and offers a switch every time, but he prefers door 2 when he has a choice. Always switching still wins whenever you start with a goat. The overall chance stays at $2/3$.

The door number can now matter. If Monty always chooses door 2 when he can, he opens it whenever the car is behind 1 or 3. Those locations started equally likely and both lead to the same observation. Given that he opened door 2, switching now wins half the time. Try the door 3 case in the first practice question. The lab's final experiment compares both cases.

If Monty sometimes reveals the car or offers a switch only in certain games, you need to know which games reach the decision. Those rules can change the overall answer too.

#### A host who doesn't know where the car is

Suppose a different host opens door 2 or 3 at random, with equal chances, regardless of where the car is. You picked door 1. This time the host opens door 2 and happens to reveal a goat. Let $E$ mean you see both the door number and the goat.

If the car is behind door 1, the host opens door 2 and shows a goat half the time. If the car is behind door 3, the chance is again $1/2$. With the car behind door 2, the observation is impossible. That leaves two paths of equal weight.

$$
P(C_1,E)=\frac13\cdot\frac12=\frac16,\qquad
P(C_3,E)=\frac13\cdot\frac12=\frac16.
$$

The chance of winning by switching to door 3 is now $(1/6)/(1/6+1/6)=1/2$. In the original game, a car behind door 3 forced Monty to open door 2. Here the host could have opened door 3 and shown you the car. That's why the same sight leads to a different answer.

### 2.7.2 Conditioning on the first step

In some problems you can take one step and recognize the problem that's left. You may be back where you started, or you may have the same question with a new starting point. **First-step analysis** uses the possible first steps as the cases in the law of total probability.

#### Bobo's family tree · Example 2.7.2

Bobo is the only amoeba in a pond. At the end of each minute, each living amoeba dies, continues as one, or splits into two. These outcomes are equally likely. All amoebas follow the same rule, and the choices are independent across individuals and minutes. Once the pond is empty, it stays empty.

Will the population ever disappear? Let $D$ mean eventual extinction starting from one amoeba and let $x=P(D)$. We don't yet know $x$, but we can use it to describe what happens after the first minute.

| Amoebas after one minute | What must happen for extinction? | Conditional probability |
|---|---|---|
| None | The pond is already empty. | $1$ |
| One | Starting from one amoeba, the population must die out. | $x$ |
| Two | Both lines of descendants must die out. | $x^2$ |

For the last row, follow the two lines of descendants separately. Each begins with one amoeba, so each has probability $x$ of dying out. They develop independently. If either line survives forever, the pond never empties. We need both lines to die out, which has probability $x\cdot x=x^2$.

Average the three rows with equal weights. The chance on the left is the same $x$ we used on the right.

$$
x=\frac13\cdot1+\frac13 x+\frac13 x^2.
$$

Multiply by 3, move all terms to one side and factor.

$$
3x=1+x+x^2 \quad\Longrightarrow\quad x^2-2x+1=0
\quad\Longrightarrow\quad (x-1)^2=0.
$$

The only solution is $x=1$. The population eventually dies out with probability one.

#### How long might that take?

For any fixed number of minutes $t$, Bobo has probability $(1/3)^t$ of staying alone the whole time. For two minutes that's $1/9$. So there's no fixed deadline by which extinction is certain.

The notebook asks for the chance $x_t$ that the pond is empty *by* minute $t$. At the start $x_0=0$. To be empty by minute $t+1$, after the first step each remaining line has only $t$ minutes to disappear. The same three rows give

$$
x_{t+1}=\frac{1+x_t+x_t^2}{3}.
$$

By minute 1, only immediate death counts, so $x_1=1/3$. By minute 2 the chance has risen to

$$
x_2=\frac{1+1/3+(1/3)^2}{3}=\frac{13}{27}\approx 0.4815.
$$

Every population that has vanished by minute 1 is also gone by minute 2. That's why the probabilities can only increase as you extend the deadline.

#### Gambler's ruin · Example 2.7.3

A and B play independent rounds for one dollar each. A wins a round with probability $p$ and B wins with probability $q=1-p$. The loser gives the winner a dollar. Between them they have $N$ dollars. They stop as soon as one player has all the money.

Suppose A starts with $i$ dollars. Mark that amount on a number line from 0 to $N$. A win moves the mark one place to the right and a loss moves it one place to the left. This is a **random walk**. If A has $i$ dollars, B has $N-i$, so you only need to track one player's fortune.

Let $p_i$ be the chance that A reaches $N$ before 0 when starting at $i$. The subscript matters. $p$ is the chance of winning one round, while $p_i$ is the chance of winning the whole game.

At either end the game is over. These two known values are the **boundary conditions**.

$$
p_0=0,\qquad p_N=1.
$$

At any interior position, a win leaves A with $i+1$ dollars and a loss leaves A with $i-1$. The future rounds are independent of the first one, so we can use the winning chances for those two new positions.

$$
p_i=p\cdot p_{i+1}+q\cdot p_{i-1},\qquad 1\le i\le N-1.
$$

This is a **difference equation**. It links the winning chance at each position to the chances at its neighbors.

#### A fair game with three dollars

Let $N=3$ and $p=q=1/2$. Starting at one dollar, A must win the next round to stay in the game. Starting at two, A can win immediately or drop back to one. Using $p_0=0$ and $p_3=1$ gives

$$
p_1=\frac12p_2,\qquad p_2=\frac12+\frac12p_1.
$$

Substitute the expression for $p_2$ into the first equation.

$$
p_1=\frac12\left(\frac12+\frac12p_1\right)=\frac14+\frac14p_1.
$$

Subtract $p_1/4$ from both sides. Then $3p_1/4=1/4$, so $p_1=1/3$. Going back to $p_2$ gives $1/2+(1/2)(1/3)=2/3$.

#### Solving for any starting fortune

For now assume $0\lt p\lt 1$. Since $p+q=1$, we can write the left side of the difference equation as $p\cdot p_i+q\cdot p_i$. Collect the terms with the same coefficient.

$$
p(p_{i+1}-p_i)=q(p_i-p_{i-1}).
$$

Each difference measures how much an extra dollar adds to A's chance of winning. Write $d_i=p_i-p_{i-1}$ for the increase from dollar $i-1$ to dollar $i$, and let $r=q/p$. Dividing by $p$ gives

$$
d_{i+1}=r d_i.
$$

That tells us how to find all the increases from the first one. We have $d_2=rd_1$, $d_3=r^2d_1$ and in general $d_i=r^{i-1}d_1$.

Add the first $i$ differences. The middle terms cancel in $(p_1-p_0)+(p_2-p_1)+\cdots+(p_i-p_{i-1})$. Since $p_0=0$, you're left with $p_i$. If you add all $N$ differences, you must reach $p_N=1$.

$$
p_i=d_1(1+r+\cdots+r^{i-1}),\qquad 1=d_1(1+r+\cdots+r^{N-1}).
$$

In a fair game $r=1$, so the $N$ differences are equal. They add to 1, making each one $1/N$. A's chance of winning is exactly A's starting share of the money.

$$
p_i=\frac{i}{N}\qquad\text{when }p=\frac12.
$$

For $r\ne 1$, divide the expression for $p_i$ by the expression for 1. The factor $d_1$ cancels. To simplify each sum, write $S_i=1+r+\cdots+r^{i-1}$. Multiplying by $r$ gives $rS_i=r+\cdots+r^i$, so subtracting gives $(1-r)S_i=1-r^i$. The same calculation works for $S_N$.

$$
p_i=\frac{S_i}{S_N}
=\frac{(1-r^i)/(1-r)}{(1-r^N)/(1-r)}
=\frac{1-r^i}{1-r^N},\qquad r=\frac{q}{p}.
$$

If $p=0$, A loses every round from any interior position. If $p=1$, A wins every round from there. At the endpoints the game has already ended, so the boundary conditions still apply.

#### Another route through the characteristic equation

The book solves the difference equation by trying $p_i=x^i$. For $0\lt p\lt 1$ and $x\ne 0$, substituting and dividing by $x^{i-1}$ gives

$$
x^i=px^{i+1}+qx^{i-1}
\quad\Longrightarrow\quad px^2-x+q=0.
$$

This polynomial equation is the **characteristic equation**. Since $p+q=1$, it factors as $(x-1)(px-q)=0$. The roots are 1 and $q/p=r$.

For distinct roots, both $1$ and $r^i$ solve the recursion, and so does any combination $a+br^i$. Two consecutive starting values determine all later values through the recursion. Since the roots differ, we can choose $a$ and $b$ to match any such starting pair.

Use the endpoints to choose the coefficients.

$$
a+b=0,\qquad a+br^N=1.
$$

The first equation gives $b=-a$. Substitute into the second to get $a(1-r^N)=1$. Thus $a=-b=1/(1-r^N)$, and we recover $p_i=(1-r^i)/(1-r^N)$.

For a fair game the roots coincide. The recursion says each value is the average of its two neighbors. A straight line $p_i=a+bi$ has that property. The endpoints give $a=0$ and $b=1/N$.

You can check that the unequal formula approaches the fair answer as $p$ approaches $1/2$. Then $r$ approaches 1. Each term in the two sums approaches 1, leaving $i$ terms divided by $N$ terms. If you've studied calculus, L'Hôpital's rule gives the same limit by differentiating with respect to $r$.

$$
\lim_{r\to 1}\frac{1-r^i}{1-r^N}
=\lim_{r\to 1}\frac{i r^{i-1}}{N r^{N-1}}=\frac{i}{N}.
$$

#### A small disadvantage over a long game

Give each player 100 dollars and let A win each round with probability 0.49. Then $i=100$, $N=200$ and $r=0.51/0.49=51/49$. Factor the denominator as a difference of squares.

$$
p_{100}=\frac{1-r^{100}}{(1-r^{100})(1+r^{100})}
=\frac{1}{1+(51/49)^{100}}\approx 0.018.
$$

A has a 49% chance of winning the next round but only about a 1.8% chance of winning the game. To collect all the money, A has to win 100 more rounds than B before B builds the same lead. That gives a small disadvantage many rounds to affect the result. Even in a fair game, a player who starts with a small fraction of the money has a small chance of winning it all.

#### Could the game go on forever?

Work out B's chance separately. B starts with $N-i$ dollars and wins rounds with probability $q$. For a fair game, B wins with probability $(N-i)/N$. Otherwise, with $0\lt p\lt 1$, switch $p$ and $q$, which replaces $r$ by $1/r$. Multiply the top and bottom by $r^N$ and change both signs.

$$
P(\text{B wins})=\frac{1-r^{-(N-i)}}{1-r^{-N}}=\frac{r^i-r^N}{1-r^N}.
$$

Add the two winning probabilities.

$$
\frac{1-r^i}{1-r^N}+\frac{r^i-r^N}{1-r^N}=1.
$$

The fair probabilities also sum to 1. Since both players can't win the same game, that leaves probability zero for playing forever. As with Bobo, reaching an endpoint with probability one doesn't give you a fixed finishing time.

### Check yourself

**1.** You chose door 1. Monty always opens door 2 when he has a choice, but this time he opened door 3. Where is the car? How does your answer fit with the overall $2/3$ chance of winning by switching?

<details>
<summary>Check the three car locations against Monty's rule</summary>

If the car were behind door 1, Monty would have opened door 2. If it were behind door 3, he couldn't have opened door 3. That leaves door 2, so switching wins for certain in these games.

Monty opens door 3 in one third of all games and door 2 in the other two thirds. Switching wins half the time in that second group. The total is $1(1/3)+(1/2)(2/3)=2/3$.

</details>

**2.** In a game with three dollars in total, A starts with one dollar and wins each round with probability $1/3$. Use the differences $d_i$ to find A's chance of winning the game.

<details>
<summary>Work out how much each extra dollar is worth</summary>

The ratio is $r=q/p=(2/3)/(1/3)=2$. So the three differences are $d_1$, $2d_1$ and $4d_1$. They sum to 1, giving $7d_1=1$.

Starting one dollar above zero gives $p_1=d_1=1/7$. At two dollars $p_2=d_1+2d_1=3/7$. You can check the first step from one dollar. A must win the round and then win from two dollars, which has probability $(1/3)(3/7)=1/7$.

</details>

[Chapter guide](README.md) · [← Independence](04-independence.md) · [Next · Pitfalls →](06-pitfalls.md)

[Chapter guide](README.md) · [← Independence](04-independence.md) · **05 of 06** · [Next · Pitfalls →](06-pitfalls.md)

# Choosing a useful first question

A player picks a door. A colony starts with one organism. Two gamblers each put a dollar on the table. In every story, many different things could happen next. Writing a list of all the ways the story can end would be a lot of work. For the last two stories, the list might never end.

We can often find the answer by asking a question about just one part of the story.

## 2.7 Conditioning as a problem-solving tool

Suppose you could ask for a hint before doing a calculation. What would you most like to know? A useful hint has two properties. You can work out how likely its possible answers are. Once you have an answer, the remaining problem gets easier.

You don't actually need anyone to give you the hint. Work through each possible answer and use the law of total probability to put the cases back together. Your cases must cover everything and mustn't overlap. Then every way to win contributes exactly once.

### 2.7.1 Strategy: condition on what you wish you knew

#### Monty Hall · Example 2.7.1

One of three doors hides a car. The other two hide goats. You get to keep whatever is behind your final door. The car was placed uniformly at random and you have no inside information. You point to a door.

Monty knows where the car is. He opens a different door to reveal a goat. He then offers you the chance to switch to the only other closed door. Should you take it?

Make the rules precise before calculating anything.

- Monty always opens a door. He never opens yours or reveals the car.
- If two doors are available, he chooses between them with equal probabilities.
- He always offers the switch.

Call your initial pick door 1. We can rename the doors this way because the rules don't favor a particular label. Let $C_i$ mean that the car is behind door $i$. The most useful thing to know is the car's location. Given that, you can score the switching strategy without guessing which goat Monty will show you.

| Hidden fact | What Monty can open | What a switch does |
|---|---|---|
| Car behind 1 | Either other door | Gives up the car |
| Car behind 2 | Only door 3 | Takes the car |
| Car behind 3 | Only door 2 | Takes the car |

The only way to lose by switching is to start with the car. Let $W$ be the event that the switching strategy wins. Weight each row by its original chance.

$$
P(W)=\sum_{i=1}^3 P(W\mid C_i)P(C_i)
=0\cdot\frac13+1\cdot\frac13+1\cdot\frac13=\frac23.
$$

The row probabilities are equal because of how the car is placed. Within a row the outcome of switching is certain. Staying wins only on the first row, with probability one third.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.5.png" width="1010" alt="The initial choice of door one leads to three car locations. The first splits into two ways to lose by switching. The others each force one way to win."></p>

<p align="center"><em>Follow a path to its prize. Multiply the branch probabilities to see how much that path counts.</em></p>

Read the tree from left to right (figure 2.5). The first column fixes your choice. The next locates the car. In the top branch Monty can open either goat door. The third column therefore splits that branch in half. Each path to a goat on the far right weighs $(1/3)(1/2)=1/6$.

Now look at the other two branches. Monty has no discretion. Each second step carries probability one, leaving the full one third on each path to a car. The four pictures on the right are easy to count and dangerous to treat as equally likely.

Imagine playing a thousand times. You'd expect about 333 correct initial choices. If you always switch, those are the games you lose. The other roughly 667 games start with a mistake. Monty removes the other goat for you in every one of those games.

#### What if you wait to see the door number?

The strategy above was chosen before Monty did anything. At decision time you know something extra. Suppose he opened door 2. Could that specific information make staying better?

Call the observation $M_2$. In the tree, put a finger on each path that passes through “Monty opens door 2.” The upper path has weight one sixth and ends in a goat. The bottom path has weight one third and ends in the car. The two middle paths both show Monty opening door 3. Our clue rules out both of them.

Add the surviving weights to get $P(M_2)=1/6+1/3=1/2$. The bottom path accounts for the following share of the surviving probability.

$$
P(W\mid M_2)=\frac{P(W,M_2)}{P(M_2)}=\frac{1/3}{1/2}=\frac23.
$$

Try the same question with Bayes' rule. What is the chance that our original pick was correct? If it was, Monty could freely pick a goat and would choose door 2 half the time. So

$$
P(C_1\mid M_2)=\frac{P(M_2\mid C_1)P(C_1)}{P(M_2)}
=\frac{(1/2)(1/3)}{1/2}=\frac13.
$$

Door 2 is open and contains a goat. The rest of the probability must be on door 3. Both methods choose the same action.

There's also a short symmetry argument. Interchanging the names of the two unchosen doors changes nothing in the standard rules. If $x$ is your chance of winning by switching after seeing one of those doors opened, it is the same after seeing the other. The law of total probability then says your overall chance is $xP(M_2)+xP(M_3)=x$. We already calculated that overall chance.

#### Why two doors feel like a tie

Seeing two possibilities is tempting evidence for a fair split. Remember the equally likely outcomes requirement from Chapter 1. A car behind your first door gave the host two choices. A car behind the other closed door forced him to show exactly the goat you saw. One hypothesis makes the observation more likely.

The book describes the objections Marilyn vos Savant received after explaining the switch in her magazine column. Try changing the scale if it still feels like a tie. Imagine a million doors. You choose one and the host, who knows where the car is, opens all but one of the unchosen doors to reveal goats. For your own door to win, you had to pick the car out of a million at the beginning. For the other closed door to win, all you had to do was miss.

What if the host has a favorite door? Under the goat rule and a guaranteed offer, **always switching** still wins exactly when you chose a goat. A preference can change your chance of winning *given a particular door number*. The lab's final experiment shows how. If the host sometimes reveals the car or offers a switch only in selected games, even the set of games in which you face a decision can change. Write down that selection rule before reusing an answer.

### 2.7.2 Strategy: condition on the first step

Some experiments start over in a familiar state after one step. Here the most useful hint is the outcome of that step. **First-step analysis** means splitting by that outcome, then expressing what remains using the same question you started with.

#### Bobo's family tree · Example 2.7.2

One amoeba, Bobo, lives in a pond. At the end of each minute each living amoeba has three equally likely possibilities. It dies, continues as one, or splits into two. Every individual follows the same rule independently of all the other decisions. Once the pond is empty, it stays empty.

Will the population eventually disappear? Let $D$ mean eventual extinction starting from one amoeba, and write $x=P(D)$. We don't know $x$ yet. We do know how to use it after the first minute.

| Amoebas after the first minute | What remains to happen | Conditional chance of extinction |
|---|---|---|
| None | The pond is already empty | $1$ |
| One | The original problem starts over | $x$ |
| Two | Both family lines must disappear | $x^2$ |

Why a square? Follow the descendants of each new amoeba separately. Each line starts from one individual and therefore has extinction chance $x$. The model makes the lines independent. If either one lives forever the population survives. That's why we need their intersection.

Average the rows. The answer on the left is the same unknown we used in the rows on the right.

$$
x=\frac13+\frac13x+\frac13x^2.
$$

Multiply by three and move everything to one side. We get $x^2-2x+1=0$, or $(x-1)^2=0$. The only solution is $x=1$. The population eventually goes extinct with probability one.

That statement puts no deadline on extinction. There's a positive probability that Bobo simply stays alone through every minute of any fixed observation period. For example, the chance of staying alone for the first two minutes is $(1/3)^2=1/9$. In the notebook we ask how often the population has already vanished by each deadline. Watching those probabilities rise helps distinguish “eventually” from “by next Tuesday.”

#### Gambler's ruin · Example 2.7.3

A and B bet one dollar on each independent round. A wins a round with probability $p$, and B wins with probability $q=1-p$. The loser gives the winner a dollar. There are $N$ dollars between them. The game ends as soon as one player owns all of them.

Suppose A starts with $i$ dollars. Imagine marking A's fortune on a number line. A win moves the mark one place right and a loss moves it one place left. This is a **random walk**. B's fortune is always $N-i$ when A's is $i$, so we can describe the entire state with a single integer.

We want the chance A gets to $N$ before reaching zero. Write $p_i$ for that chance. Keep the subscript visible. The symbol $p$ by itself means a chance of winning *one round*.

At the endpoints we know the answer immediately. The **boundary conditions** are $p_0=0$ and $p_N=1$. For every interior starting point, consider the two possible first steps. If A wins, the remaining game has starting point $i+1$. After a loss it starts at $i-1$. Weight the chances of winning from those positions.

$$
p_i=p\cdot p_{i+1}+q\cdot p_{i-1},\qquad 1\le i\le N-1.
$$

This is a **difference equation**. It links values at neighboring positions. To see how the boundaries help, try an invented fair game with three dollars in total. Starting at one dollar, A must first win to have any chance. So $p_1=p_2/2$. Starting at two, A can win immediately or drop to one. That gives $p_2=1/2+p_1/2$. Substitution gives $p_1=1/4+p_1/4$. Solving gives $p_1=1/3$ and $p_2=2/3$.

#### Solving for any starting fortune

Assume $0\lt p\lt 1$ for the algebra. Because $p+q=1$, we can write the left side as $p\cdot p_i+q\cdot p_i$. Now collect the terms with the same coefficient.

$$
p(p_{i+1}-p_i)=q(p_i-p_{i-1}).
$$

Each difference measures the extra chance of winning that comes with one more dollar. Name that difference $d_i=p_i-p_{i-1}$ and put $r=q/p$. Then $d_{i+1}=r d_i$. Once we know the first gap, we know every gap.

Start at $p_0=0$ and add the first $i$ gaps. If we add all $N$ gaps instead, we must arrive at $p_N=1$. These two facts give

$$
p_i=d_1(1+r+\cdots+r^{i-1}),\qquad
1=d_1(1+r+\cdots+r^{N-1}).
$$

When the game is fair, $r=1$. All the gaps are equal and must sum to one. Each gap is $1/N$, so $p_i=i/N$. A's chance of winning the whole game is exactly A's starting share of the money.

Otherwise divide the shorter sum by the longer one. Multiplying a geometric sum by $1-r$ cancels every interior term. That gives the book's solution for unequal round probabilities.

$$
p_i=\frac{1-r^i}{1-r^N},\qquad r=\frac qp,\quad p\ne\frac12.
$$

If the round is deterministic, use the story directly. From an interior position A always loses when $p=0$ and always wins when $p=1$. Already finished games keep their boundary values.

#### How the characteristic equation gives the same result

The chapter's algebra starts by trying $p_i=x^i$ in the difference equation. Divide by $x^{i-1}$ to see which nonzero values of $x$ work. The resulting polynomial is called the **characteristic equation**.

$$
px^2-x+q=0,\qquad (x-1)(px-q)=0.
$$

The roots are one and $q/p$. With different roots, the general solution is $a+b r^i$. Both terms solve the recursion, and choosing two starting values determines every later value. At zero the boundary gives $a+b=0$. At $N$ we get $a+b r^N=1$. So $a=-b=1/(1-r^N)$, exactly the coefficients in the fraction above.

For a fair round the roots coincide. A constant and a straight line both satisfy the recursion, because the middle value of a straight line is the average of its neighbors. Write $p_i=a+bi$. The endpoints fix $a=0$ and $b=1/N$.

Does the unequal formula approach the fair answer smoothly? As $p$ approaches one half, $r$ approaches one. Each term of the gap sums approaches one, leaving $i$ terms divided by $N$ terms. If you know calculus, the same check using L'Hôpital's rule differentiates the numerator and denominator of the fraction with respect to $r$.

$$
\lim_{r\to 1}\frac{1-r^i}{1-r^N}
=\lim_{r\to 1}\frac{i r^{i-1}}{N r^{N-1}}=\frac{i}{N}.
$$

#### A small disadvantage over a long game

In the book's example each player starts with 100 dollars. Let A's chance per round be 0.49. Now $r=51/49$, slightly above one. Factor the denominator as a difference of squares.

$$
p_{100}=\frac{1-r^{100}}{1-r^{200}}=\frac{1}{1+r^{100}}\approx 0.018.
$$

A's chance of winning the game is only about 1.8%. To finish at the top, A needs a net gain of a hundred rounds. An advantage that looks tiny on one step has many opportunities to affect which boundary comes first. Even in a fair game a player with a small starting share has a small chance of collecting all the money.

What about B? Swap the players. B starts with $N-i$ and moves toward victory with round probability $q$. For a fair game the answer is $(N-i)/N$. In the unequal case invert $r$ in the previous formula. Multiplying top and bottom by $r^N$ simplifies it.

$$
P(\text{B wins})=\frac{1-r^{-(N-i)}}{1-r^{-N}}=\frac{r^i-r^N}{1-r^N}.
$$

Add A's probability to B's. You get one. Because they cannot both win, this also shows the probability of playing forever is zero. Like Bobo's extinction, eventual termination doesn't require a fixed time limit.

### Check yourself

**1.** Monty always opens door 2 when he has a choice. You picked door 1 and see him open door 3. What would have happened if the car were behind your first pick?

<details>
<summary>Use the host's preference</summary>

He would have opened door 2. He also couldn't have opened door 3 if it hid the car. So the car must be behind door 2. Switching wins for certain in this subset of games. The original strategy still wins two thirds of all games because the rule about revealing a goat remains in place.

</details>

**2.** In an invented three-dollar game, A starts with one dollar and wins each round with probability one third. Use the gaps to find the chance that A wins the whole game.

<details>
<summary>Scale the gaps so they add up to one</summary>

The ratio $q/p$ is two. The gaps are proportional to $1,2,4$. Their sum before scaling is seven. Starting one dollar above zero gives A just the first gap, so $p_1=1/7$. To check it, $p_2=3/7$. A wins from the first position only by moving to the second one first, and $(1/3)(3/7)=1/7$.

</details>

[Chapter guide](README.md) · [← Independence](04-independence.md) · [Next · Pitfalls →](06-pitfalls.md)

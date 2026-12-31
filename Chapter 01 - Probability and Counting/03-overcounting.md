[Chapter guide](README.md) · [← Multiplication rule](02-multiplication.md) · **03 of 05** · [Next · Story proofs →](04-story-proofs.md)

# 1.4.2 Adjusting for overcounting

Suppose your committee list includes Ana with Bo and, farther down, Bo with Ana. Can you fix it by cutting the count in half? Only if you can explain why every committee appears twice. This lesson shows how to find the repetition factor and what to do when it varies.

## Find the repetition factor

You look under a fence and see only the legs of some sheep. You count 48 legs. Every sheep has 4, so there are $48/4 = 12$ sheep. You counted each sheep four times, and one division fixed it.

**Adjusting for overcounting** works in the same way. If your method counts every possibility exactly $c$ times, divide the result by $c$.

The word "every" matters. If one sheep hides a leg, you get $47/4$, and that fraction tells you something went wrong. A whole number is no proof that all is well, though. In the previous part, we saw 36 ordered pairs of ice cream cones. Half of 36 is 18, but the right answer was 21. Each of the six pairs with identical cones appeared only once.

### Committees and teams (Example 1.4.13)

Give the four people in our group a label each. We write `12` for the pair made up of the first two people.

**(a) In how many ways can we choose a committee of two?** The entire list fits on one line.

12, 13, 14, 23, 24, 34

There are six. We can also pick a first member in 4 ways and a second member in 3 ways, which gives $4 \cdot 3 = 12$ ordered picks. But "1, then 2" and "2, then 1" are the same committee. Every committee was counted exactly twice, so the answer is $12/2 = 6$.

**(b) In how many ways can we split the four people into two teams of two?** Here are three routes to the answer.

- **List them.** The splits are 12 against 34, 13 against 24, and 14 against 23. That makes 3. With more people, such a list soon gets too long.
- **Follow one person.** Person 1 needs a teammate, and there are 3 candidates. The other two people form the second team.
- **Use part (a).** We can choose one team in 6 ways. But if we choose 12, the other team is 34, and if we choose 34, the other team is 12. Both choices describe the same split, so we divide by 2 and get $6/2 = 3$.

Why does (b) need one more division than (a)? A committee is different from the people left over. Two teams without names play the same role, so swapping them changes nothing. If the teams were called Red and Blue, the swap would matter and the answer would be 6.

### Binomial coefficients (Definition 1.4.14)

Choosing a committee is such a common task that its count has its own symbol. For nonnegative integers $n$ and $k$, the **binomial coefficient**

$$
\binom{n}{k}
$$

tells us how many subsets with $k$ elements a set with $n$ elements has. We read it as "$n$ choose $k$".

Changing the order in which we write the elements of a set leaves the set unchanged. So $\binom{n}{k}$ counts the ways to choose $k$ of $n$ objects without replacement when order doesn't matter. Our committees tell us that $\binom{4}{2} = 6$.

Let's look at all subsets of a set with 4 elements, sorted by size. There is 1 empty set, then there are 4 subsets with one element and 6 with two. Three elements give 4 subsets, because you only decide who stays out. The whole set is the last one. The sum is $1 + 4 + 6 + 4 + 1 = 16$, which matches the $2^4$ subsets from the previous part.

In the Python lab, `combinations` lists the groups and `comb` returns their count. If you only need the number, you can skip generating the list.

### The formula (Theorem 1.4.15)

Choose 3 people out of 5, called A, B, C, D and E. If order counted, there would be $5 \cdot 4 \cdot 3 = 60$ ways. How often does the committee {A, B, C} appear among them? It appears once for every order of its members.

ABC, ACB, BAC, BCA, CAB, CBA

That is $3! = 6$ times. The same holds for every other committee, so $\binom{5}{3} = 60/6 = 10$.

Nothing in this argument depends on the numbers 5 and 3. For $k \le n$, we get

$$
\binom{n}{k} = \frac{n(n-1)\cdots(n-k+1)}{k!} = \frac{n!}{(n-k)! \cdot k!}.
$$

In the middle expression, the top counts ordered choices without replacement (Theorem 1.4.8). The bottom, $k!$, is the number of orders of the $k$ chosen objects. Each subset was counted that many times. To reach the expression on the right, multiply top and bottom by $(n-k)!$. The product on top then runs all the way down to 1 and becomes $n!$.

For $k > n$, we have $\binom{n}{k} = 0$. A set with 3 elements has no subset with 5 elements.

### Which version should you calculate? (note 1.4.16)

Both fractions are equal, but they don't cost the same work. Take $\binom{100}{2}$. The middle expression needs one multiplication and one division.

$$
\binom{100}{2} = \frac{100 \cdot 99}{2} = 4950
$$

The version with factorials asks for $100!/(98! \cdot 2!)$. The integer $100!$ has 158 digits. Almost all of that work cancels against $98!$. On the way, a program that keeps only a limited number of digits has to round.

The factorial version has another gap. For $k > n$, it would contain the factorial of a negative number, which isn't defined. There are still zero ways to choose that many distinct objects.

### Club officers (Example 1.4.17)

A club with $n$ members needs a president, a vice president and a treasurer. The titles make the three places different, so order matters. There are $n(n-1)(n-2)$ ways.

Now suppose the club wants three officers without titles. Each group of three people was counted $3!$ times, once for each way to hand out the titles. So the answer is

$$
\binom{n}{3} = \frac{n(n-1)(n-2)}{3!}.
$$

With 10 members, that is 720 ways with titles and 120 without.

Here is a quick test. Imagine that two of the chosen people swap places. If the result is now different, order matters. If nothing changes, find out how many different orders correspond to each group. Divide by that factor only when it's the same for every group.

### Rearranging the letters of a word (Example 1.4.18)

**LALALAAA** contains three copies of L and five of A. A rearrangement is fixed as soon as you know which positions hold an L, because the A's fill the rest. So we choose 3 of 8 positions.

$$
\binom{8}{3} = \frac{8 \cdot 7 \cdot 6}{3!} = 56
$$

You could also choose the 5 positions for the A's. Both choices describe the same words, so $\binom{8}{5}$ is 56 too.

**STATISTICS** has three copies each of S and T. It also contains two copies of I, one A and one C. We can count its rearrangements in two ways.

*Fill the positions.* The S's take 3 of the 10 positions, in $\binom{10}{3} = 120$ ways. The T's take 3 of the 7 that are left, in $\binom{7}{3} = 35$ ways. The I's take 2 of the remaining 4, in $\binom{4}{2} = 6$ ways. The A has 2 positions to choose from, and the C gets the last one. The product is $120 \cdot 35 \cdot 6 \cdot 2 = 50{,}400$.

*Label, then divide.* Pretend that all ten letters are different, as if each S had its own color. Then there are $10!$ orders. Now remove the colors. The S's can trade places in $3!$ ways without changing the word, the T's in $3!$ ways and the I's in $2!$ ways. So each word was counted $6 \cdot 6 \cdot 2 = 72$ times.

$$
\frac{10!}{3! \cdot 3! \cdot 2!} = \frac{3{,}628{,}800}{72} = 50{,}400
$$

The two methods agree. Counting in two different ways is one of the best checks you have.

### The binomial theorem (Example 1.4.19)

Where does the name "binomial coefficient" come from? A binomial is an expression with two terms, such as $x + y$. Let's multiply three of them.

$$
(x+y)(x+y)(x+y)
$$

To get one term of the result, pick either $x$ or $y$ from each bracket. This gives $2 \cdot 2 \cdot 2 = 8$ terms. Look at $xxy$, $xyx$ and $yxx$. Each uses $x$ twice and $y$ once. All three equal $x^2y$, so together they give $3x^2y$. The 3 is $\binom{3}{2}$, the number of ways to choose which two brackets supply the $x$. Doing this for all 8 terms gives

$$
(x+y)^3 = x^3 + 3x^2y + 3xy^2 + y^3.
$$

With $n$ brackets, the same reasoning proves the **binomial theorem**.

$$
(x+y)^n = \sum_{k=0}^{n} \binom{n}{k} x^k y^{n-k}
$$

The sign $\sum$ tells us to add the terms for $k = 0, 1, \ldots, n$. Here $k$ is the number of brackets that supply an $x$, and the other $n-k$ brackets supply a $y$. The binomial coefficient says in how many ways that can happen.

Try $x = y = 1$. The left side is $2^n$, and the right side adds up all the binomial coefficients. For $n = 4$, that is the sum of 16 we saw above.

### A full house in poker (Example 1.4.20)

You get 5 cards from a well-shuffled deck of 52. A **full house** has three cards of one rank and two cards of another, for example three 7s and two 10s. The order of the cards doesn't matter. How likely is it?

**All hands.** A hand is a set of 5 cards, so there are $\binom{52}{5} = 2{,}598{,}960$ hands. Are they equally likely? Yes. The 5 cards in a hand are always different, so every hand comes from exactly $5! = 120$ ordered deals. So the naive definition applies.

**Full houses.** Build one step by step, and follow one path through the tree.

1. Choose the rank for the triple in 13 ways. Suppose you choose sevens.
2. Choose three sevens in $\binom{4}{3} = 4$ ways.
3. Choose the pair's rank from the 12 remaining ranks. Suppose you choose tens.
4. Choose two tens in $\binom{4}{2} = 6$ ways.

Every path splits in the same way, so we multiply and then divide.

$$
P(\text{full house}) = \frac{13 \binom{4}{3} \cdot 12 \binom{4}{2}}{\binom{52}{5}} = \frac{3744}{2{,}598{,}960} \approx 0.00144
$$

That is about 1 hand in 694.

Watch the factor $13 \cdot 12$. Why not choose the two ranks in $\binom{13}{2} = 78$ ways? Because they have different jobs. Trading the ranks changes which cards you hold. With $\binom{13}{2}$, you would lose half of the full houses.

The decimal number is handy at the card table. The count in symbols also tells you where it came from. The denominator $\binom{52}{5}$ tells you that you picked five cards from a deck of 52.

### The Newton-Pepys problem (Example 1.4.21)

Samuel Pepys had a gambling question about dice, so he asked Isaac Newton. Which of these events is the most likely?

- **A** requires at least one 6 when you roll 6 fair dice
- **B** requires at least two 6s when you roll 12 fair dice
- **C** requires at least three 6s when you roll 18 fair dice

Make a guess before you go on. In each game, one die in six shows a 6 on average, so all three may look equally good.

Assume the dice are independent. If we label them, there are $6^6$, $6^{12}$ and $6^{18}$ outcomes, and in each game they are equally likely. As in the birthday problem, we can count the complement by listing the outcomes with *too few* 6s.

**A fails if there is no 6.** Then each of the 6 dice shows one of the numbers 1 to 5, in $5^6$ ways.

$$
P(A) = 1 - \frac{5^6}{6^6} \approx 0.67
$$

**B fails if there is no 6 or only one.** No 6 at all happens in $5^{12}$ ways. For exactly one 6, choose the die that shows it in $\binom{12}{1}$ ways, and let the other 11 dice show 1 to 5.

$$
P(B) = 1 - \frac{5^{12} + \binom{12}{1} 5^{11}}{6^{12}} \approx 0.62
$$

**C fails if there are fewer than three 6s.** For exactly two, choose the two dice in $\binom{18}{2} = 153$ ways. Each remaining die has five possible faces. To count the zero-six and one-six cases, follow the same argument as in B with the larger set of dice.

$$
P(C) = 1 - \frac{5^{18} + \binom{18}{1} 5^{17} + \binom{18}{2} 5^{16}}{6^{18}} \approx 0.60
$$

So A is the most likely.

Newton's calculation gave the right answer, and he added an intuitive reason for it. That reason was not valid, because it never used the fact that the dice are fair. With loaded dice, the order of A, B and C can change, as Stephen Stigler explained. So an argument that would work for all dice can't be correct.

### The Bose–Einstein count for unordered draws with replacement (Example 1.4.22)

One kind of selection is still missing. You choose $k$ times from $n$ objects *with* replacement, and all that counts is how often you chose each object.

Take two scoops of ice cream from three flavors, C, V and S, where both scoops may be the same. With order, there are $3^2 = 9$ results. Without order, there are 6.

CC, VV, SS, CV, CS, VS

Can we get from 9 to 6 by dividing? No. CV was counted twice, but CC was counted once, so no single $c$ works. We need a new idea.

We can encode every selection as a different object and decode it to recover the selection exactly. The two descriptions are **isomorphic** here because the encoding pairs up the possibilities one for one. Give each object a box. Each time you choose an object, drop a particle into its box. The particles all look alike, so only the number in each box counts.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/01.%20chapter%2001/figure%201.6.png" width="1046" alt="Four boxes with one, two, three and one particles, and below them the same content drawn with bars and dots"></p>

<p align="center"><em>Boxes with particles on top, and the same information as a row of walls and dots below.</em></p>

The top row shows four boxes holding seven particles (figure 1.6). The bottom row is a code for this picture. A thick bar is a wall and a dot is a particle. Reading from left to right, the successive groups have one, two, three and one dot. Neighboring boxes share a wall, so 4 boxes need only 3 inner walls. The two outer walls are always there and tell us nothing.

Now code our scoops. The three boxes stand for C, V and S, in this order, and each code has 2 dots.

```text
CC  | ● ● | | |
CV  | ● | ● | |
CS  | ● | | ● |
VV  | | ● ● | |
VS  | | ● | ● |
SS  | | | ● ● |
```

Two walls with nothing between them are an empty box. Each choice has one code, and each code belongs to one choice. So we can count codes instead of choices.

Codes are easy to count. Between the outer walls there are $k$ dots and $n-1$ inner walls, which makes $n+k-1$ positions. Choose the $k$ positions for the dots, and the walls fill the rest.

$$
\binom{n+k-1}{k}
$$

For the scoops, this is $\binom{4}{2} = 6$. For the figure, it is $\binom{10}{7} = 120$ ways to fill the boxes. It also explains the two cones from the previous part. Six kinds and two choices give $\binom{7}{2} = 21$.

This method is often called **stars and bars**, with stars in place of our dots. It answers another question too. How many solutions does

$$
x_1 + x_2 + \cdots + x_n = k
$$

have if each $x_i$ is a nonnegative integer? Read $x_i$ as the number of particles in box $i$, and the answer is the same binomial coefficient. With $n = 3$ and $k = 2$, the scoops CV become the solution $1 + 1 + 0 = 2$.

The name honors two physicists, Satyendra Nath Bose and Albert Einstein. In the 1920s, they studied particles that can't be told apart. Their work predicted an unusual state of matter, now called a Bose-Einstein condensate.

### When this count must not be used (note 1.4.23)

The Bose-Einstein count is correct as a count. The trouble starts when you put it into the naive definition, because that needs equally likely outcomes.

Suppose a machine chooses each scoop independently, giving all flavors the same chance. The 9 ordered results are equally likely, and in 3 of them both flavors are the same. So the probability of two equal scoops is $3/9 = 1/3$. If you use the 6 unordered results instead, you get $3/6 = 1/2$. This overstates the chance because CV can happen in two ways and CC in only one.

A survey works like the machine. If you draw $k$ times from a population of $n$, independently and uniformly with replacement, the $n^k$ ordered samples are equally likely. The unordered samples are not.

The same holds for birthdays. Take $k = 3$ people and $n = 365$ days, and ignore the order of the list. We can't just divide $365^3$ by $3!$. The list (May 1, March 31, April 11) has 6 orders, but (March 31, March 31, April 11) has only 3. The Bose-Einstein count handles this and gives $\binom{367}{3} = 8{,}171{,}255$ unordered lists. Still, the first of these lists is twice as likely as the second. For probabilities, we must go back to the $365^3$ ordered lists.

How many ordered outcomes stand behind each unordered one? For poker hands it is always 120, so we may use unordered hands. If the number varies, count with order. Only in rare cases are Bose-Einstein outcomes themselves equally likely.

## Four ways to choose

May objects repeat? Does order matter? These questions tell you which count to use. The numbers in the table are for $n = 3$ and $k = 2$.

| | Order matters | Order ignored |
|---|---|---|
| **With replacement** | $n^k$, here 9 | $\binom{n+k-1}{k}$, here 6 |
| **Without replacement** | $n(n-1)\cdots(n-k+1)$, here 6 | $\binom{n}{k}$, here 3 |

In the bottom row, you go from left to right by dividing by $k!$. In the top row, no single division works.

## Check yourself

**1.** In how many ways can 8 people choose a team of 3 among themselves? In how many ways can they choose a captain, a goalkeeper and a coach?

<details>
<summary>Answer</summary>

The team has no order, so we get $\binom{8}{3} = 56$. For three different people filling three distinct jobs, the ordered count is $8 \cdot 7 \cdot 6 = 336$, which is $3!$ times as many.

</details>

**2.** In how many ways can you rearrange the letters of MISSISSIPPI?

<details>
<summary>Answer</summary>

Both I and S occur four times. P appears twice and M once. So the answer is $\frac{11!}{4! \cdot 4! \cdot 2!} = 34{,}650$.

</details>

**3.** In how many ways can six people split into three pairs without names?

<details>
<summary>Answer</summary>

Choosing the pairs one after another gives $\binom{6}{2} \binom{4}{2} \binom{2}{2} = 15 \cdot 6 \cdot 1 = 90$. The three pairs can appear in $3! = 6$ orders, so the answer is $90/6 = 15$.

</details>

**4.** A shop sells 3 kinds of donuts. How many different boxes of 4 donuts can you buy? If each donut is picked independently and uniformly, are all boxes equally likely?

<details>
<summary>Answer</summary>

Set $n=3$ and $k=4$. The number of boxes is $\binom{6}{4} = 15$. They are not equally likely. A box with four equal donuts comes from one ordered pick, while a mixed box comes from several.

</details>

## Summary

If a method counts everything exactly $c$ times, divide by $c$. Dividing ordered choices by $k!$ gives the binomial coefficient, which counted committees, words, brackets, poker hands and dice. When repeats are allowed and order is ignored, division fails, and walls and dots take over. That last count is correct, but its outcomes are rarely equally likely.

In the next lesson we'll prove identities by counting the same set of objects in two different ways.

[Chapter guide](README.md) · [← Multiplication rule](02-multiplication.md) · [Next · Story proofs →](04-story-proofs.md)

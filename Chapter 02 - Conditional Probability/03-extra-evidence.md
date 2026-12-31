[Chapter guide](README.md) · [← Bayes' rule](02-bayes.md) · **03 of 06** · [Next · Independence →](04-independence.md)

# When you already know something

You flipped a mystery coin three times and saw three heads. What should you expect from the fourth flip? You can't start from scratch, because the first three flips have taught you something about the coin. You need a way to calculate while you hold on to what you already know.

The probability rules you already know keep working after an update.

## 2.4 Conditional probabilities are probabilities

### The rules survive an update

Fix an event $E$ with $P(E)\gt 0$ and suppose you learn that it happened. Everything outside $E$ is gone. Inside this smaller world, probabilities behave as they always did.

- Every $P(A\mid E)$ lies between 0 and 1.
- $P(S\mid E)=1$ and $P(\varnothing\mid E)=0$.
- If $A_1,A_2,\ldots$ are disjoint, the probability of their union given $E$ is the sum of the values $P(A_j\mid E)$.
- $P(A^c\mid E)=1-P(A\mid E)$.
- $P(A\cup B\mid E)=P(A\mid E)+P(B\mid E)-P(A\cap B\mid E)$.

In each line, the evidence stays the same from start to finish. That's the part people forget. Go back to the [diary of 100 mornings](01-conditioning.md). With dark clouds, the chance of rain was 0.60. So with dark clouds, the chance of *no rain* is 0.40. What about the chance of rain without dark clouds? The complement rule can't tell you, because now the evidence has changed. The diary said about 0.03.

### Only one event is being asked about · Note 2.4.1

It's easy to read $P(A\mid E)$ as the probability of something called “A given E.” No such event exists. Think of $P$ as a machine. You feed it an event and get a number back. Learning $E$ gives you a second machine, written $P(\cdot\mid E)$. The dot marks the place where the event goes in. Feed the same $A$ into both machines, and you may get two different numbers. The first is $P(A)$, and the second is $P(A\mid E)$.

### Why the rules still hold

Give the second machine a short name. For every event $A$, let $\tilde{P}(A)=P(A\mid E)$. To show that $\tilde{P}$ is a probability function, we check the two axioms from [Chapter 1](https://github.com/farrelrassya/Introduction-to-Probability/blob/main/Chapter%2001%20-%20Probability%20and%20Counting/05-probability.md).

**The first axiom** is about the impossible event and the whole space. Nothing lies in $\varnothing\cap E$, and $S\cap E$ is just $E$.

$$
\tilde{P}(\varnothing)=\frac{P(\varnothing)}{P(E)}=0,\qquad \tilde{P}(S)=\frac{P(E)}{P(E)}=1
$$

**The second axiom** is about disjoint events $A_1,A_2,\ldots$. Cut each one down to the part inside $E$. The parts $A_j\cap E$ are still disjoint, because shrinking sets can't create an overlap. Together they make up the part of the union that lies inside $E$. So the ordinary second axiom lets us add them.

$$
\tilde{P}\left(\bigcup_{j=1}^{\infty}A_j\right)=\frac{P\left(\bigcup_{j=1}^{\infty}(A_j\cap E)\right)}{P(E)}=\sum_{j=1}^{\infty}\frac{P(A_j\cap E)}{P(E)}=\sum_{j=1}^{\infty}\tilde{P}(A_j)
$$

Both axioms hold. In Chapter 1, the complement rule and the addition rule followed from these axioms alone. They therefore hold for $\tilde{P}$ too, as do the other results that follow directly from the axioms. A particular assumption about the original probabilities, such as independence, needs a separate check.

### Every probability has a background

You can also read this in the other direction. A plain $P(A)$ always leans on something you know or assume. Think about the chance of rain on November 1. You might use the share of rainy days in past years. Do you count all days, only autumn days or only the first of November? Is the airport's weather station close enough? Each choice puts different information behind the bar.

If we call the background knowledge $K$, then $P(A)$ is short for $P(A\mid K)$. We leave out $K$ when it stays fixed for the whole problem. Two careful people can choose different backgrounds and start from different priors. Once new evidence arrives, both can update with the same rules.

### Bayes and LOTP with something in hand · Theorems 2.4.2 and 2.4.3

Take Bayes' rule and put $E$ behind every bar. It holds when $P(A\cap E)$ and $P(B\cap E)$ are positive.

$$
P(A\mid B,E)=\frac{P(B\mid A,E)P(A\mid E)}{P(B\mid E)}
$$

Do the same with the law of total probability. The events $A_1,\ldots,A_n$ form a partition, and each $P(A_i\cap E)$ is positive.

$$
P(B\mid E)=\sum_{i=1}^{n}P(B\mid A_i,E)P(A_i\mid E)
$$

The weights have changed as well. They are now $P(A_i\mid E)$, the probabilities of the cases after you learned $E$.

This settles a question from [lesson 01](01-conditioning.md). You draw two cards, and the second one is red. How likely is it that the first is a heart? It would help to know if the second card is a heart, so use that as your two cases. Half of the red cards are hearts, which makes each case equally likely. If the second card is a heart, 12 hearts remain among the other 51 cards. If it's a diamond, all 13 remain.

$$
\frac{12}{51}\cdot\frac{1}{2}+\frac{13}{51}\cdot\frac{1}{2}=\frac{25}{102}
$$

That's the answer we got from the definition.

### The fourth flip · Example 2.4.4

Let's return to the mystery coin. It's either fair or biased with a $3/4$ chance of heads, and you picked it at random. Let $F$ be the event that it's fair and $A$ the event that the first three flips were heads. [Lesson 02](02-bayes.md) found $P(F\mid A)=8/35$. Let $H$ be heads on the fourth flip. What is $P(H\mid A)$?

If you knew the coin, this would be easy. Use the two coins as cases and keep $A$ behind every bar.

$$
P(H\mid A)=P(H\mid F,A)P(F\mid A)+P(H\mid F^c,A)P(F^c\mid A)
$$

Once you know the coin, the earlier flips tell you nothing more about the next one. So $P(H\mid F,A)$ is $1/2$ and $P(H\mid F^c,A)$ is $3/4$.

$$
P(H\mid A)=\frac{1}{2}\cdot\frac{8}{35}+\frac{3}{4}\cdot\frac{27}{35}=\frac{97}{140}\approx 0.69
$$

Before any flips, the chance of heads was the plain average of $1/2$ and $3/4$, which is 0.625. Three heads raised it to 0.69. The coin itself didn't change and has no memory. You learned which coin you're probably holding, and that shifts the weights.

You can do the same calculation in the language of the second machine. Set $\tilde{P}(B)=P(B\mid A)$ for every event $B$. Then the ordinary law of total probability gives

$$
\tilde{P}(H)=\tilde{P}(H\mid F)\tilde{P}(F)+\tilde{P}(H\mid F^c)\tilde{P}(F^c).
$$

This is the same sum in shorter notation. Pick whichever version helps you keep track of what you know.

### When everyone agrees · Example 2.4.5

The book quotes an article by Lisa Zyga about a rule in ancient Jewish law. In that account, a unanimous vote to convict led to acquittal. Why might complete agreement make someone suspect a problem with the process?

Here is a model with $n$ judges. The suspect is guilty with prior probability $p$. With probability $s$, a systemic error occurs, such as a hopeless defense. In that case every judge votes to convict. The error has nothing to do with whether the suspect is guilty. Without an error, the judges vote independently once the suspect's guilt or innocence is fixed. Each one votes to convict a guilty suspect with probability $c$ and an innocent one with probability $w$. The judges are better than guessing, so $w\lt 1/2\lt c$. We also assume that all four probabilities lie strictly between 0 and 1.

Write $G$ for “the suspect is guilty” and $B$ for “a systemic error occurs.”

**Suppose exactly $k$ judges vote to convict, with $k\lt n$.** Somebody voted to acquit, so there was no systemic error. Ruling out an error leaves the chance of guilt at $p$, because errors and guilt are independent. Now look at one particular group of $k$ judges. For a guilty suspect, they all convict and the rest acquit with probability $c^k(1-c)^{n-k}$. For an innocent suspect, replace $c$ with $w$. The number of possible groups is $\binom{n}{k}$ in both cases, so it cancels in Bayes' rule.

$$
P(G\mid k\text{ votes})=\frac{pc^k(1-c)^{n-k}}{pc^k(1-c)^{n-k}+(1-p)w^k(1-w)^{n-k}}
$$

**Suppose all $n$ judges vote to convict.** Call this event $U$. Now there are two possible explanations, so use LOTP with the cases “error” and “no error.” An error makes $U$ certain. Without one, a guilty suspect gets $n$ votes with probability $c^n$.

$$
P(U\mid G)=s+(1-s)c^n
$$

$$
P(U\mid G^c)=s+(1-s)w^n
$$

The weights are $s$ and $1-s$ in both lines, because guilt doesn't affect the chance of an error. Bayes' rule finishes the job.

$$
P(G\mid U)=\frac{p\left(s+(1-s)c^n\right)}{p\left(s+(1-s)c^n\right)+(1-p)\left(s+(1-s)w^n\right)}
$$

**Is a larger unanimous panel always more convincing?** For illustration, try $p=0.5$ and $s=0.05$. Use $c=0.8$ and $w=0.2$ for the votes.

| Judges, all voting to convict | Chance that the suspect is guilty |
|---:|---:|
| 1 | 0.77 |
| 3 | 0.90 |
| 5 | 0.88 |
| 10 | 0.75 |
| 20 | 0.55 |

The answer is no. At first, more votes help. Then the chance of guilt falls back toward the prior of 0.5. Twenty independent judges would hardly ever agree by themselves, even about a guilty suspect. An error makes them agree every time. So a large unanimous panel mostly tells you that an error occurred, and in that case the votes say nothing about guilt. In the formula, $c^n$ and $w^n$ shrink to 0 as $n$ grows. Only $s$ is left in both places, and the fraction approaches $p$.

### Three ways to use two clues

Suppose you want $P(A\mid B,C)$. You have three routes.

**Treat both clues as one.** Use the definition with the single event $B\cap C$. This works well if the clues are easy to handle together.

$$
P(A\mid B,C)=\frac{P(A,B,C)}{P(B,C)}
$$

**Keep $C$ in the background and update on $B$.** This suits a problem where everything takes place in a world where $C$ is known.

$$
P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}
$$

**Keep $B$ in the background and update on $C$.** The formula is the same with $B$ and $C$ swapped. It's a separate route because one of the two may be much easier to fill in. Decide which clue plays which role before you start plugging in numbers.

$$
P(A\mid B,C)=\frac{P(C\mid A,B)P(A\mid B)}{P(C\mid B)}
$$

Say the fourth flip also lands heads. Is the coin fair? Start from what you knew after three heads and update on $H$.

$$
P(F\mid H,A)=\frac{\frac{1}{2}\cdot\frac{8}{35}}{97/140}=\frac{16}{97}\approx 0.16
$$

Or treat the four heads as one clue. The priors are equal and cancel.

$$
P(F\mid H,A)=\frac{(1/2)^4}{(1/2)^4+(3/4)^4}=\frac{16}{97}
$$

You get the same number whether the evidence arrives in pieces or all at once.

### Common traps

- **Changing the evidence halfway.** $1-P(A\mid E)$ is $P(A^c\mid E)$. It says nothing about $P(A\mid E^c)$.
- **Keeping the old weights.** After you learn $E$, LOTP needs $P(A_i\mid E)$.
- **Counting a clue twice.** Once a clue is part of your prior, don't update on it again.
- **Treating agreement as proof.** Ask what else could make everyone agree.

### Check yourself

**1.** Among the members who visit a gym in the morning, 70% use the pool and 50% use the weights. Of all the morning visitors, 30% use both. Let $E$ be the event that a randomly chosen member visits in the morning. Let $A$ stand for the pool and $B$ for the weights. Find $P(A\cup B\mid E)$ and $P(A^c\cap B^c\mid E)$. Can you find $P(A\mid E^c)$ from this information?

<details>
<summary>Stay inside the morning group</summary>

All three percentages describe morning members, so the usual addition rule applies. $P(A\cup B\mid E)=0.7+0.5-0.3=0.9$.

Using neither is the complement of using at least one. So $P(A^c\cap B^c\mid E)=1-0.9=0.1$.

You can't find $P(A\mid E^c)$. It describes people who don't come in the morning, and none of these numbers are about them. In particular, it doesn't have to be 0.3.

</details>

**2.** A bag holds one four-sided die and one six-sided die, both fair and numbered from 1. You draw a die at random and roll a 3. You roll the same die again. What is the chance that the second roll is 1 or 2? Compare it with the chance before you rolled at all.

<details>
<summary>Update the weights first</summary>

Let $D$ be the event that you drew the four-sided die and $A$ the event that the first roll is 3. The dice were equally likely, so the priors cancel and $P(D\mid A)=\frac{1/4}{1/4+1/6}=\frac{3}{5}$.

Given the die, the second roll is independent of the first. A 1 or 2 has probability $\frac{2}{4}$ on the four-sided die and $\frac{2}{6}$ on the other.

LOTP with $A$ in the background gives $\frac{1}{2}\cdot\frac{3}{5}+\frac{1}{3}\cdot\frac{2}{5}=\frac{13}{30}\approx 0.43$.

Before any roll, the weights were equal and the chance was $\frac{1}{2}\cdot\frac{1}{2}+\frac{1}{3}\cdot\frac{1}{2}=\frac{5}{12}\approx 0.42$. Rolling a 3 is a small hint that you hold the four-sided die, so the chance goes up a little.

</details>

### Summary

Once you learn that $E$ happened, $P(\cdot\mid E)$ is a probability function like any other. You can use every rule you know, as long as $E$ stays behind every bar. The same idea lets you add clues one at a time, with the posterior from one step serving as the prior for the next.

In the coin example, knowing the coin made the earlier flips irrelevant for the next one. The next lesson gives that situation a name.

[Chapter guide](README.md) · [← Bayes' rule](02-bayes.md) · [Next · Independence →](04-independence.md)

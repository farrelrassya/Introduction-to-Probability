[Chapter guide](README.md) · **01 of 06** · [Next · Bayes' rule →](02-bayes.md)

# How evidence changes a probability

You're about to leave the house. Should you take an umbrella? With the curtains closed, all you have is what you know about the season. One look at the sky can change your mind. The weather hasn't changed in those few seconds. Your information has.

This lesson turns that change of mind into a calculation. You'll write down what you know, throw out what it rules out and measure what is left. Along the way you'll see two clues that sound alike and still lead to different answers.

## 2.1 The importance of thinking conditionally

### A sky full of evidence

Let $R$ be the event that it rains today, and let $C$ be the event that you see dark clouds in the morning. Your assessment before looking outside is $P(R)$. Your assessment after seeing the clouds is $P(R\mid C)$. Read it as “the probability of R given C.” The question goes to the left of the bar, and what you know goes to the right.

To see both numbers side by side, imagine a diary of 100 mornings. We made up the counts for this lesson.

| Morning sky | Rain later | No rain | Total |
|---|---:|---:|---:|
| Dark clouds | 18 | 12 | 30 |
| No dark clouds | 2 | 68 | 70 |
| Total | 20 | 80 | 100 |

Pick one of these mornings at random. It rained on 20 of them, so $P(R)=0.20$. Now suppose someone tells you that the chosen morning had dark clouds. Only the first row is still possible. It holds 30 mornings, and 18 of them turned wet, so $P(R\mid C)=18/30=0.60$.

What if there were no dark clouds? Then you're in the second row. Rain followed on 2 of those 70 mornings, or about 3%. Evidence can push a probability up or down. It can also leave the probability where it was, and [lesson 04](04-independence.md) is about that case.

Going from $P(R)$ to $P(R\mid C)$ is called **conditioning** on $C$.

### Evidence keeps arriving

By noon you may also know that the air pressure is falling and that it's raining across town. Call the pieces of evidence $B_1,B_2,\ldots,B_n$. Your updated probability is $P(R\mid B_1,B_2,\ldots,B_n)$. Each comma stands for “and,” so you condition on all of these events having happened together.

When the first drops land on your sleeve, the question is settled. Rain is now part of the evidence, and its probability is 1.

### The two jobs of conditioning

Updating a belief is the first job. The second is splitting a hard problem into easier ones. Suppose you want the chance that a parcel arrives on time, but you don't know which of two couriers has it. Each courier's own record may be easy to look up. So you answer the question for one courier, then for the other, and combine the answers. [Lesson 02](02-bayes.md) gives you the rule for combining them. [Lesson 05](05-first-step.md) uses the same idea for games that unfold in stages, where it is called first-step analysis.

These two jobs turn up all over the subject. That's why the book calls conditioning “the soul of statistics.”

### There is always something behind the bar

Even $P(R)=0.20$ used information. It came from this diary, and a diary from another town or season would give another number. Every probability rests on some background knowledge, and people often don't mention it. If you and a friend disagree about a probability, first check whether you're assuming the same things. [Lesson 03](03-extra-evidence.md) comes back to this.

## 2.2 Definition and intuition

### From the diary to a definition · Definition 2.2.1

We found 0.60 by dividing 18 by 30. Divide both counts by 100, and the ratio stays the same.

$$
P(R\mid C)=\frac{18}{30}=\frac{18/100}{30/100}=\frac{P(R\cap C)}{P(C)}.
$$

The last fraction doesn't mention mornings or counts, so we can use it for any experiment. For events $A$ and $B$ with $P(B)\gt 0$, the **conditional probability** of $A$ given $B$ is

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

The denominator measures all the ways the evidence can happen. The numerator measures the part of it where $A$ happens too. We ask for $P(B)\gt 0$ because dividing by zero has no meaning. In practice, the definition covers evidence that had some chance of turning up.

The two sides of an update have names. $P(A)$ is the **prior** probability, your assessment before you use the evidence. $P(A\mid B)$ is the **posterior** probability, your assessment afterward.

Try the definition on three extreme cases.

- **The evidence is the event itself.** Then $P(A\mid A)=P(A\cap A)/P(A)=1$. Once you know that $A$ happened, you're sure of it.
- **The evidence rules the event out.** If $A$ and $B$ can't happen together, the numerator is 0, and so is the answer.
- **The evidence guarantees the event.** If every outcome of $B$ also lies in $A$, then $A\cap B=B$ and the answer is 1.

One warning about the notation. The bar doesn't build a new set the way $\cap$ and $\cup$ do. In $P(A\mid B)$ we're still asking about the event $A$. Only our information has changed.

### Two cards · Example 2.2.2

Shuffle a standard deck well. Draw two cards, one after the other, and don't put the first one back. We'll write $A$ for “the first card is a heart” and $B$ for “the second card is red.” What are $P(A\mid B)$ and $P(B\mid A)$?

The definition needs three ingredients.

**Both events together.** There are $52\cdot 51$ equally likely ways to draw two cards in order. For a success, the first card can be any of the 13 hearts. A heart is red, so 25 red cards remain for the second draw.

$$
P(A\cap B)=\frac{13\cdot 25}{52\cdot 51}=\frac{25}{204}.
$$

**The first card.** Hearts make up a quarter of the deck, so $P(A)=1/4$.

**The second card.** Before you turn anything over, the second card could be any of the 52 cards, and none is favored. Half of them are red, so $P(B)=1/2$. A count agrees. Choose the second card first, in 26 ways, and any of the other 51 cards can then sit in front of it. This gives $26\cdot 51$ successes out of $52\cdot 51$. The multiplication rule lets you fill in the positions in either order.

Now divide by the probability of the evidence.

$$
P(A\mid B)=\frac{25/204}{1/2}=\frac{25}{102}\approx 0.245
$$

$$
P(B\mid A)=\frac{25/204}{1/4}=\frac{25}{51}\approx 0.490
$$

Three features of this example will matter throughout the chapter.

**The two sides of the bar have different roles.** Both answers use the same numerator. They divide it by different things. Mistaking one for the other is known as the prosecutor's fallacy, and [lesson 06](06-pitfalls.md) shows how much damage it can do. The answers would match if $A$ and $B$ were equally likely. Suppose $B$ meant “the second card is a heart.” Then each event has probability $1/4$ and the overlap is $\frac{13\cdot 12}{52\cdot 51}=\frac{1}{17}$. Both conditional probabilities become $4/17$.

**The bar doesn't care about time.** Asking about the first card given the second can feel backward. The second card can't reach back and change the first. It can still tell you something about it. Conditioning measures what one fact says about another, whether or not either one caused the other. Picture taking one card with your left hand and one with your right at the same moment. The calculation is unchanged, and now neither card is “first.”

**Sometimes the answer is in plain sight.** If the first card is a heart, 51 cards remain and 25 of them are red. So $P(B\mid A)=25/51$, and you didn't need the definition. The other direction resists this shortcut. Hearing that the second card is red raises a new question. Is it a heart? If so, fewer hearts are left for the first position. [Lesson 03](03-extra-evidence.md) handles this by working through both cases.

### Pebble World · Intuition 2.2.3

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.1.png" width="1060" alt="Three panels. Nine pebbles with outlines A and B, then only the four pebbles in B, then the same four pebbles drawn larger."></p>

<p align="center"><em>Keep the pebbles that fit the evidence, then scale them up until they carry all the mass.</em></p>

Read the panels from left to right (figure 2.1). The first one shows nine pebbles, and we'll give them equal mass. The solid line surrounds the five pebbles of $A$. The dashed line surrounds the four pebbles of $B$. Only the center pebble lies in both, so $P(A)=5/9$ and $P(A\cap B)=1/9$.

In the second panel you've learned that $B$ happened. The five pebbles outside $B$ are no longer possible, so they're gone. The solid outline is still there, but it now holds a single pebble.

The four survivors have a total mass of $4/9$. A probability model needs a total of 1. In the third panel they've been scaled up, and each has mass $1/4$. One of the four lies in $A$, so $P(A\mid B)=1/4$. Here the evidence made $A$ less likely.

Scaling the masses so that they add up to 1 is called **renormalizing**. Why multiply, when we could also add the same amount to each pebble? The evidence removed some outcomes. It told us nothing new about how the survivors compare with each other. If one pebble was twice as heavy as its neighbor, it should stay twice as heavy. Multiplying every survivor by the same number $m$ keeps that comparison intact. The new total has to be 1, so $m\cdot P(B)=1$, which gives $m=1/P(B)$. The part of $A$ inside $B$ then weighs $P(A\cap B)/P(B)$. That's the definition again.

Test it with unequal masses. Suppose $B$ holds just two pebbles, with masses 0.1 and 0.2. After conditioning they weigh $1/3$ and $2/3$. The second is still twice as heavy as the first, and every pebble outside $B$ has mass 0.

### Many repetitions · Intuition 2.2.4

You can also read a conditional probability as a long-run fraction. Repeat the experiment many times and keep a list. Then look only at the repetitions where the evidence occurred.

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.2.png" width="1046" alt="Six strings of zeros and ones. Four strings that start with 1 are circled, and two of those are bold because their second digit is also 1."></p>

<p align="center"><em>Circled rows fit the evidence. Bold rows fit the evidence and the question.</em></p>

Each row is one repetition, recorded as a string of zeros and ones (figure 2.2). $B$ happens when a row starts with 1. $A$ happens when the second digit is a 1. The rows where $B$ happened are circled. Four rows qualify. Two of those start with a pair of ones, and they're printed in bold. So $A$ happened in 2 of the 4 circled rows.

Look at the second and fifth rows. Their second digit is 1 as well. They aren't circled, so they play no part in this fraction.

The dots at the bottom say that the list goes on. Six rows are too few to trust. Imagine $n$ repetitions instead. Let $n_B$ be the number where $B$ happened, and $n_{AB}$ the number where both happened.

$$
\frac{n_{AB}}{n_B}=\frac{n_{AB}/n}{n_B/n}\approx\frac{P(A\cap B)}{P(B)}
$$

The left side is what you count, and the right side is the definition. This also tells you how to estimate a conditional probability by simulation. Run many trials, keep those where the evidence happened and find the fraction of them where the event happened too.

### Two children · Example 2.2.5

In the 1950s Martin Gardner put a puzzle in his *Scientific American* column, and people have argued about it ever since. In our words, it goes like this. Mr. Jones is a father of two, and his older child is a girl. How likely is it that he has two girls? Mr. Smith is also a father of two, and at least one of his children is a boy. How likely is it that he has two boys?

Gardner answered $1/2$ for the first family and $1/3$ for the second. Those answers depend on a model with three assumptions.

1. Each child is recorded as either a boy or a girl. This is a simplification, since those two labels don't fit everyone.
2. Both labels are equally likely. The chapter gives a U.S. birth ratio of about 105 boys for every 100 girls as an example of how the equal-chance assumption can miss real variation.
3. The two children are independent, so knowing about one tells you nothing about the other. Identical twins would break this assumption.

The model gives four equally likely outcomes. The first letter stands for the older child. To compare the two clues fairly, let's ask about girls both times. By symmetry, “at least one boy” works just like “at least one girl.”

| Outcome | Probability | Clue “the older child is a girl” | Clue “at least one girl” |
|---|---:|---|---|
| GG | 1/4 | possible | possible |
| GB | 1/4 | possible | possible |
| BG | 1/4 | ruled out | possible |
| BB | 1/4 | ruled out | ruled out |

In both cases GG fits the clue, so the overlap in the numerator is just the probability of GG.

$$
P(\text{both girls}\mid\text{older is a girl})=\frac{1/4}{1/2}=\frac{1}{2}
$$

$$
P(\text{both girls}\mid\text{at least one girl})=\frac{1/4}{3/4}=\frac{1}{3}
$$

Why do they differ? The first clue points at a particular child. That child is settled, and the only open question is the other one, who is a girl half the time. You'd get the same answer if you heard that the younger child is a girl. The second clue points at nobody. It removes BB and leaves three families, and two of the three include a boy.

### A child you happen to meet · Example 2.2.6

A family has two children. You run into one of them, and she is a girl. How likely is it that both are girls? Keep the three assumptions and add a fourth. You're equally likely to meet either child, whatever the genders are.

It sounds as if you've learned that at least one child is a girl. Let's list everything that could have happened. An outcome now has two parts, the family and the child you meet. Each family type has probability $1/4$, and you meet each child half the time. That makes eight cases with probability $1/8$ each.

| Family | You meet the older child | You meet the younger child |
|---|---|---|
| GG | girl | girl |
| GB | girl | boy |
| BG | boy | girl |
| BB | boy | boy |

You met a girl, so you're in one of the four cells marked “girl.” Two of them are in the GG row. The answer is $2/4=1/2$.

The definition agrees. Let $G_1$ mean that the older child is a girl, and $G_2$ that the younger one is. Let $G_3$ mean that you meet a girl. If both children are girls, you're certain to meet a girl. So $G_1\cap G_2\cap G_3$ is the same event as $G_1\cap G_2$.

$$
P(G_1\cap G_2\mid G_3)=\frac{P(G_1\cap G_2)}{P(G_3)}=\frac{1/4}{1/2}=\frac{1}{2}
$$

The table shows what makes this clue stronger than “at least one girl.” A family with two girls always shows you a girl. A family with one girl does so only half the time.

Now change how the meeting comes about. Choose a family uniformly first, then meet one of its children. Imagine a rule that keeps a boy indoors if he has a sister. From a GB or BG family you could only ever meet the girl. Meeting a girl would then tell you that the family has at least one, and nothing more. The answer would drop to $1/3$. The girl in front of you looks the same in both stories. What changed is how she came to be there. Whenever you're given data, ask how it was collected.

### A girl born in winter · Example 2.2.7

In a family with two children, at least one is a girl with a winter birthday. How likely is it that both are girls? Keep the assumptions of the first puzzle and add two about seasons. A birthday falls in each of the four seasons with the same probability. A child's season tells you nothing about gender or about the other child.

Each child now has one of eight equally likely types, such as “girl, winter” or “boy, spring.” Two children give $8\cdot 8=64$ equally likely pairs, and we can count the ones we need.

**Pairs with at least one winter girl.** The older child is a winter girl in 8 pairs, and so is the younger child. One pair has two winter girls and was counted twice. That leaves $8+8-1=15$ pairs.

**Pairs that also consist of two girls.** Each child now has only four types to choose from. The same argument gives $4+4-1=7$ pairs.

$$
P(\text{both girls}\mid\text{at least one winter girl})=\frac{7/64}{15/64}=\frac{7}{15}\approx 0.467
$$

You can also get there with complements. A given child fails to be a winter girl with probability $7/8$, so the denominator is $1-(7/8)^2=15/64$. For the numerator, both children are girls with probability $1/4$, and then at least one has a winter birthday with probability $1-(3/4)^2=7/16$. The product is $7/64$.

Without the season, the answer was $1/3$. How can the season matter if it tells you nothing about gender? Ask which families can produce the clue. A family with two girls has two chances to include a winter girl, and it succeeds with probability $7/16$. A family with one girl has a single chance, with probability $1/4$. So the two-girl families are almost twice as good at producing this clue. There are twice as many families with exactly one girl. The two effects nearly cancel, and the answer lands just below one half.

A more specific clue brings you even closer. Replace the four seasons with $k$ equally likely labels. The same count gives $(2k-1)/(4k-1)$. With $k=1$ the label says nothing, and we're back at $1/3$. With 365 equally likely birthdays the answer is $729/1459$, or about 0.4997. A very detailed description almost singles out one child, and then only the other child is in doubt. Exercise 29 in the book extends this to any trait that is independent of gender.

### Common traps

- **Swapping the two sides of the bar.** Say the sentence out loud, starting with “given that.”
- **Stopping at the overlap.** $P(A\cap B)$ is a share of all outcomes. $P(A\mid B)$ is a share of the outcomes in $B$.
- **Looking for a cause.** Evidence can tell you about something that happened earlier.
- **Skipping the story behind the clue.** The same fact can mean different things if it was collected in different ways.

### Check yourself

**1.** Roll a fair red die and a fair blue die independently. Find the probability that the total is at least 10, first given that the red die shows 5, and then given that at least one die shows 5. Which of the two clues in Gardner's puzzle does each one resemble?

<details>
<summary>Compare the two clues</summary>

If the red die shows 5, the blue die has six equally likely results. A total of at least 10 needs a 5 or a 6 on the blue die, so the answer is $2/6=1/3$.

If at least one die shows 5, count the pairs. The red die shows 5 in six pairs, the blue die in six, and the pair (5, 5) was counted twice. That leaves 11 pairs. The total is at least 10 in (5, 5), (5, 6) and (6, 5), so the answer is $3/11\approx 0.27$.

The first clue names a die, like “the older child is a girl.” The second names no die, like “at least one is a girl.”

</details>

**2.** A library looks back at 400 loans. Of these, 90 were films and the rest were books. In total 120 loans came back late, and 60 of the late ones were films. You pick one loan at random. Let $L$ be the event that it was late and $F$ the event that it was a film. Find $P(L)$, $P(L\mid F)$ and $P(F\mid L)$. Then say in words what each conditional probability tells the library.

<details>
<summary>Work through the counts</summary>

The prior is $P(L)=120/400=0.30$.

Given a film, only 90 loans are possible, and 60 of them were late. So $P(L\mid F)=60/90=2/3$.

Given a late loan, only 120 loans are possible, and 60 of them were films. So $P(F\mid L)=60/120=1/2$.

The first conditional probability says that two out of three films came back late. The second says that half of the late loans were films. Both use the same 60 loans in the numerator. They compare them with different groups.

The definition gives the same results. For instance, $P(L\mid F)=\frac{60/400}{90/400}=\frac{2}{3}$.

</details>

### Summary

To condition on $B$, discard every outcome outside $B$ and rescale the rest. The formula $P(A\cap B)/P(B)$ does both steps at once. Keep track of which event is the question and which is the evidence, and ask how the evidence reached you.

You now know $P(A\mid B)$ and $P(B\mid A)$ can be far apart. Next, you'll learn how to get from one to the other.

[Chapter guide](README.md) · [Next · Bayes' rule →](02-bayes.md)

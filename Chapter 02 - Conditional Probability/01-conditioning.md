[Chapter guide](README.md) · **01 of 06** · [Next · Bayes' rule →](02-bayes.md)

# How evidence changes a probability

It rained on 20 days out of 100. You're about to leave home and you see dark clouds. Would you put the chance of rain today at 20%?

The weather record can help if it also tells you what the sky looked like each morning. Then you can find the mornings that looked like this one and see how often it rained later.

## 2.1 The importance of thinking conditionally

### Which mornings would you count?

Suppose you kept this diary for 100 days. We'll use made-up counts and pick a day at random, with each day equally likely.

| Morning sky | Rain later | No rain | Total |
|---|---:|---:|---:|
| Dark clouds | 18 | 12 | 30 |
| No dark clouds | 2 | 68 | 70 |
| Total | 20 | 80 | 100 |

Let $R$ mean it rained later that day and $C$ mean you saw dark clouds in the morning. Before you know anything about the morning, look at the bottom row. You have 20 rainy days to choose from out of 100, so $P(R)=20/100=0.20$.

Now you learn that the diary entry mentions dark clouds. Cover the second row. It rained on 18 of the 30 days that remain.

$$
P(R\mid C)=\frac{18}{30}=0.60.
$$

Read this as “the probability of rain given dark clouds.” The event you're asking about goes on the left of the bar. The information you have goes on the right. We call this **conditioning** on $C$.

If you learn instead that there were no dark clouds, use the other row. The superscript $c$ means the complement, so $C^c$ includes all the mornings without dark clouds.

$$
P(R\mid C^c)=\frac{2}{70}=\frac{1}{35}\approx 0.029.
$$

One report raises the chance of rain to 60%. The other lowers it to about 3%. In [lesson 04](04-independence.md) we'll also see cases where learning something leaves a probability unchanged.

### More news by lunchtime

Suppose you see the clouds, then notice the air pressure falling. A friend calls to say it's raining across town. You'd want to use all three observations in deciding whether to take your umbrella.

Write $B_1,B_2,\ldots,B_n$ for the observations. A comma between events means “and,” so

$$
P(R\mid B_1,B_2,\ldots,B_n)=P(R\mid B_1\cap B_2\cap\cdots\cap B_n).
$$

To estimate that probability from a diary, you'd need entries that match every observation. Our little table only records the sky and the rain. It can't tell us how much to change the forecast after the phone call.

Once the first drops hit your sleeve, you know it has rained where you are. The probability of rain at some point today is now 1.

### Using cases when you don't know which one applies

Suppose two couriers deliver parcels in your town. One handles 80% of deliveries and arrives on time 90% of the time. The other handles 20% and arrives on time 70% of the time.

For a random parcel, you can work out the chance of an on-time delivery even before you know the courier. Out of 100 parcels you'd expect $80(0.90)=72$ on time from the first courier and $20(0.70)=14$ from the second. That makes 86 out of 100.

Seeing the clouds gave us new information to use in a forecast. With the parcel, we could use conditioning even without new information. We worked out the chance of an on-time delivery for each courier and combined the answers. [Lesson 02](02-bayes.md) gives the general rule for that calculation. [Lesson 05](05-first-step.md) applies it to games where you might have to play for a long time.

These two uses help explain why Blitzstein and Hwang call conditioning “the soul of statistics.”

### What the diary assumes

A random day in our diary has a 20% chance of rain. To use that number for today, you'd want to know where and when someone kept the diary. Rainfall in another town or another season might give you a poor forecast. Even a probability written without a bar relies on background information. [Lesson 03](03-extra-evidence.md) looks at how to keep track of it.

## 2.2 Definition and intuition

### From counts to probabilities · Definition 2.2.1

Of the 100 days, 30 had dark clouds and 18 had both clouds and rain. Divide the top and bottom of $18/30$ by 100. The value stays the same, and now each part of the fraction is a probability.

$$
P(R\mid C)=\frac{18}{30}=\frac{18/100}{30/100}=\frac{P(R\cap C)}{P(C)}.
$$

For any events $A$ and $B$ with $P(B)\gt 0$, we define the **conditional probability** of $A$ given $B$ by

$$
P(A\mid B)=\frac{P(A\cap B)}{P(B)}.
$$

The denominator includes every way $B$ can happen. The numerator includes just the part where $A$ happens too. This definition works even when outcomes have unequal chances. If $P(B)=0$, the fraction would require division by zero, so we can't use it.

We call $P(A)$ the **prior** probability, the chance you assign to $A$ before learning $B$. The **posterior** probability is $P(A\mid B)$, the chance you assign afterward. In the cloudy morning example the prior was 0.20 and the posterior was 0.60.

Try the formula on a few cases where you know the answer.

- If the evidence is $A$ itself and $P(A)\gt 0$, then $P(A\mid A)=P(A)/P(A)=1$.
- If $A$ and $B$ can't both happen, $A\cap B$ is empty. The numerator is zero, so $P(A\mid B)=0$.
- If every outcome in $B$ also belongs to $A$, their intersection is $B$. Now $P(A\mid B)=P(B)/P(B)=1$.

The symbols $\cap$ and $\cup$ combine events to form a new event. The bar in $P(A\mid B)$ has a different job. It tells you what you know as you assess the chance of the original event $A$.

### Two cards drawn without replacement · Example 2.2.2

Shuffle a standard deck and deal two cards face down. You can peek at either card. How much does seeing one tell you about the other?

Let $A$ mean the first card is a heart and $B$ mean the second card is red. Compare these questions.

- Given that the second card is red, what's the chance the first is a heart?
- Given that the first card is a heart, what's the chance the second is red?

Both questions use $P(A\cap B)$. Each of the 52 cards can come first and any of the other 51 can come second. In a well-shuffled deck those $52\cdot51$ ordered pairs are equally likely. To get both events, choose one of the 13 hearts first. You've used up one red card, so you still have 25 choices for the second.

$$
P(A\cap B)=\frac{13\cdot25}{52\cdot51}=\frac{325}{2652}=\frac{25}{204}.
$$

For the first question, we need the number of pairs with a red card second. Count that position first. Any of the 26 red cards will do, and any of the other 51 cards can go in front. So $P(B)=(26\cdot51)/(52\cdot51)=1/2$.

$$
P(A\mid B)=\frac{25/204}{1/2}=\frac{325}{1326}=\frac{25}{102}\approx 0.245.
$$

For the second question, a heart comes first in $13\cdot51$ pairs. That's a quarter of the deck in the first position, so $P(A)=1/4$.

$$
P(B\mid A)=\frac{25/204}{1/4}=\frac{325}{663}=\frac{25}{51}\approx 0.490.
$$

You could get the second answer by looking at the deck after you remove a heart. Of the 51 remaining cards, 25 are red. For the first question you know the second card is red, but it could be a heart or a diamond. [Lesson 03](03-extra-evidence.md) works through those two cases.

The 325 pairs in the numerator never changed. Reversing the question changed the denominator. [Lesson 06](06-pitfalls.md) looks at a courtroom argument where confusing the two directions leads to the prosecutor's fallacy.

The answers can agree. Change $B$ to mean the second card is a heart. Now $P(A)=P(B)=1/4$ and the chance of two hearts is $(13\cdot12)/(52\cdot51)=1/17$. Dividing by $1/4$ gives $4/17$ in either direction.

If it feels odd to use the second card to reason about the first, imagine picking up both at once, one in each hand. You'd get the same counts for left and right. Looking at one card changes what you know about the other, even though the cards were on the table before you looked.

### Pebble World · Intuition 2.2.3

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.1.png" width="1060" alt="Nine equal pebbles. The solid boundary of A encloses five and the dashed boundary of B encloses four. One pebble belongs to both. The last two panels keep and enlarge the four in B."></p>

<p align="center"><em>After you learn that B happened, the four pebbles inside the dashed line carry all the probability.</em></p>

Give each pebble in the left panel (figure 2.1) probability $1/9$. Think of that number as the pebble's mass. The solid line encloses the five pebbles of $A$. The dashed line encloses the four pebbles of $B$. Only the center pebble lies inside both lines.

The middle panel shows what you can keep after learning $B$. Five pebbles disappear. The four you keep have a total mass of $4/9$, and just one of those pebbles lies in $A$.

In the right panel, we give the remaining pebbles enough mass to bring the total back to 1. We call this **renormalizing**. Each of the four now has mass $1/4$. So the chance of $A$ falls from $5/9$ to

$$
P(A\mid B)=\frac{1/9}{4/9}=\frac14.
$$

Why multiply all the masses by the same number? Suppose two pebbles inside $B$ started with masses 0.1 and 0.2. Learning that the outcome lies in $B$ gives you no reason to favor one of those two over the other any more than before. The second should stay twice as likely as the first.

If those are the only pebbles in $B$, you need their masses to add up to 1. Divide each by $0.1+0.2=0.3$. You get $1/3$ and $2/3$, still in the same ratio. Adding the same amount to both would change the ratio.

In general, if you multiply each mass in $B$ by $m$, the new total is $mP(B)$. Setting that equal to 1 gives $m=1/P(B)$. The pebbles in $A\cap B$ now carry mass $mP(A\cap B)=P(A\cap B)/P(B)$, just as the definition requires.

### Counting repeated trials · Intuition 2.2.4

<p align="center"><img src="https://raw.githubusercontent.com/farrelrassya/Introduction-to-Probability/main/Figure/02.%20chapter%2002/figure%202.2.png" width="1046" alt="Six rows of digits. Four rows start with 1 and have an oval around them. Two circled rows start with 11 and appear in bold."></p>

<p align="center"><em>Each row records one trial. Count the bold rows among the circled rows.</em></p>

Look at the first two digits of each row (figure 2.2). Let $B$ mean the first digit is 1 and $A$ mean the second digit is 1. Four rows start with 1, so they have ovals around them. Of those four, two start with 11. The observed fraction is $2/4$.

Rows two and five have a 1 in the second position too. They start with 0, so neither belongs in the numerator or the denominator.

For a more reliable estimate, repeat the same experiment independently many times. In $n$ trials, let $n_B$ count the trials where $B$ happened and $n_{AB}$ the trials where both events happened. If $n_B\gt 0$, you can write the observed fraction as

$$
\frac{n_{AB}}{n_B}=\frac{n_{AB}/n}{n_B/n}\approx\frac{P(A\cap B)}{P(B)}=P(A\mid B).
$$

As the number of trials grows, the two frequencies in the middle approach the corresponding probabilities. If $B$ is rare, check how many trials actually had $B$. Even a large simulation might leave you with just a handful to count.

### Two children · Example 2.2.5

In a puzzle Martin Gardner posed in *Scientific American* in the 1950s, Mr. Jones has two children and the older one is a girl. What's the chance both are girls? Mr. Smith also has two children. At least one is a boy. What's the chance both are boys?

Gardner's answers were $1/2$ and $1/3$. To see where they come from, imagine picking a two-child family at random and checking a family record. We'll use a simplified model.

1. Each child has one of two labels, girl (G) or boy (B). These labels don't describe everyone.
2. Each label has probability $1/2$. The book gives a U.S. birth ratio of about 105 boys for every 100 girls to illustrate how this assumption can differ from actual counts.
3. The labels are independent. Knowing one child's label tells you nothing about the other child's. Identical twins are one reason this assumption might fail.

Write the older child's label first. Each ordered pair has probability $(1/2)(1/2)=1/4$. Since the labels play identical roles in this model, we can swap boys and girls in the Smith question and compare both clues using girls.

| Family | Probability | Older child is a girl | At least one child is a girl |
|---|---:|---|---|
| GG | 1/4 | Yes | Yes |
| GB | 1/4 | Yes | Yes |
| BG | 1/4 | No | Yes |
| BB | 1/4 | No | No |

For Mr. Jones, the record leaves GG and GB. In one of those two cases the younger child is a girl too.

$$
P(\text{both girls}\mid\text{older is a girl})=\frac{1/4}{2/4}=\frac12.
$$

You'd also get $1/2$ if you knew the younger child was a girl. That would leave GG and BG.

The second clue allows a third family. The older child could be a boy with a younger sister. You have to count BG and GB separately because either order can occur.

$$
P(\text{both girls}\mid\text{at least one girl})=\frac{1/4}{3/4}=\frac13.
$$

For Mr. Smith's original question the possible families are BB, BG and GB. Just one has two boys.

### Meeting one of the children · Example 2.2.6

Pick a family as before. This time you meet one of the children and she's a girl. Is the chance of two girls still $1/3$?

Suppose you're equally likely to meet either child, regardless of the labels. Now an outcome has to record both the family and which child you met. Each cell in the two right-hand columns has probability $(1/4)(1/2)=1/8$.

| Family | You meet the older child | You meet the younger child |
|---|---|---|
| GG | Girl | Girl |
| GB | Girl | Boy |
| BG | Boy | Girl |
| BB | Boy | Boy |

Four cells say “Girl.” Two of those four belong to GG. You meet a girl every time you visit a GG family, but only half the time you visit a family with one girl. That's why GG now accounts for half of the encounters that fit your observation.

Let $G_1$ mean the older child is a girl, $G_2$ mean the younger child is a girl and $G_3$ mean you meet a girl. In a GG family $G_3$ is certain, so $G_1\cap G_2\cap G_3=G_1\cap G_2$. The definition gives

$$
P(G_1\cap G_2\mid G_3)=\frac{P(G_1\cap G_2)}{P(G_3)}=\frac{1/4}{4/8}=\frac12.
$$

Now suppose that in any family with a boy and a girl, the boy stays indoors and you meet his sister. You still choose the family at random. This time you meet a girl in every GG, GB and BG family. All three families have the same chance of producing the encounter, so you're back to $1/3$.

### A girl born in winter · Example 2.2.7

Go back to the family records. At least one child is a girl born in winter. What's the chance both children are girls?

Assume each birthday is equally likely to fall in any of the four seasons. The two birth seasons are independent of each other and of the children's labels. That gives eight equally likely combinations per child, such as a girl born in winter or a boy born in spring. In birth order there are $8\cdot8=64$ possible records.

First count the records that qualify. Fix the older child as a girl born in winter and you have eight choices for the younger child. Fix the younger child that way and you get another eight. The record with two girls born in winter appears in both lists. Subtract it once to get $8+8-1=15$.

Now count just the qualifying records with two girls. Each child can have one of four seasons, so the same count gives $4+4-1=7$.

$$
P(\text{both girls}\mid\text{at least one girl born in winter})=\frac{7/64}{15/64}=\frac{7}{15}\approx 0.467.
$$

You can check both counts with complements. Each child has probability $7/8$ of missing the description. The chance at least one fits is $1-(7/8)^2=15/64$. Both children are girls with probability $1/4$. Given two girls, the chance that at least one was born in winter is $1-(3/4)^2=7/16$. Multiplying gives $(1/4)(7/16)=7/64$.

So why did the answer rise from $1/3$? A family with one girl has one chance to qualify, with probability $1/4$. In a family with two girls either birthday can qualify, giving that family a $7/16$ chance. There are twice as many families with one girl as with two in our model, but the two-girl families are now almost twice as likely to qualify.

Now give each child one of $k$ equally likely birthday labels, independently of the other child and of the G or B labels. Ask about one particular birthday label. Each child has $2k$ possible combinations, of which $k$ describe girls. Counting in birth order and subtracting the duplicate gives

$$
\frac{k+k-1}{2k+2k-1}=\frac{2k-1}{4k-1}.
$$

With $k=1$ the extra label tells you nothing and the answer is $1/3$. If birthdays fall uniformly on 365 days and you specify one date, you get $729/1459\approx 0.4997$. For a rare label, it's unlikely both children fit the description. In that respect the clue comes close to identifying one child. The book's Exercise 29 considers a more general trait independent of gender.

### Comparing the family puzzles

It can help to picture a set of 400 families with exactly 100 of each type. That's the mix we'd expect on average under our assumptions. Each GG family qualifies under all three rules below. Compare how often the families with one girl qualify.

| What you learn | GG | GB | BG | BB | Share from GG |
|---|---:|---:|---:|---:|---:|
| The older child is a girl | 100 | 100 | 0 | 0 | $100/200=1/2$ |
| At least one child is a girl | 100 | 100 | 100 | 0 | $100/300=1/3$ |
| You meet a girl when either child is equally likely to come out | 100 | 50 | 50 | 0 | $100/200=1/2$ |

The last row uses expected counts. In a real sample you might meet 48 girls in GB families and 54 in BG families. We expect to count half the families of each mixed type because either child is equally likely to come out. A different rule would change those counts.

The winter clue also changes the number of GG families you expect to keep. A GG family qualifies with probability $7/16$, and each mixed family qualifies with probability $1/4$. Work out their shares of the qualifying group and you'll get the same $7/15$ as before.

### Before you divide

Read $P(A\mid B)$ starting with “given that $B$ happened.” For the numerator, find the probability that both $A$ and $B$ happen. Then divide by the probability of $B$. If someone reported the evidence, ask how they chose what to show you. A family record and a chance meeting can both tell you there's a girl in the family and still give different answers.

### Check yourself

**1.** Roll a fair red die and a fair blue die independently. What's the chance of a total of at least 10 if the red die shows 5? What if all you know is that at least one die shows 5? Match each clue to one of Gardner's questions.

<details>
<summary>Compare the possible rolls</summary>

With a red 5, any of the six blue faces can turn up. A blue 5 or 6 gives the required total, so the chance is $2/6=1/3$.

Write the red face first. Six pairs have a red 5 and six have a blue 5. We counted $(5,5)$ twice, so $6+6-1=11$ pairs remain. Just $(5,5)$, $(5,6)$ and $(6,5)$ reach 10 or more. The chance is $3/11\approx 0.273$.

Naming the red die resembles naming the older child. “At least one 5” leaves either die free to supply the 5, just as either child could be the girl.

</details>

**2.** Of 400 library loans, 90 were films and the rest were books. Borrowers returned 120 loans late, including 60 films. Pick one loan at random. Let $L$ mean it was late and $F$ mean it was a film. Find $P(L)$, $P(L\mid F)$ and $P(F\mid L)$. How would you explain the last two numbers to the librarian?

<details>
<summary>Choose a denominator for each question</summary>

Across all loans, $P(L)=120/400=0.30$.

Among the 90 film loans, 60 came back late. Two out of three film loans were overdue.

$$
P(L\mid F)=\frac{60/400}{90/400}=\frac{60}{90}=\frac23.
$$

Among the 120 late loans, 60 were films. Half of all overdue loans were films.

$$
P(F\mid L)=\frac{60/400}{120/400}=\frac{60}{120}=\frac12.
$$

</details>

### From late films to late returns

The librarian might know how often a film comes back late and want to know what share of the late returns are films. In the next lesson we'll use Bayes' rule to get from one answer to the other.

[Chapter guide](README.md) · [Next · Bayes' rule →](02-bayes.md)

[Chapter guide](README.md) · [← Extra evidence](03-extra-evidence.md) · **04 of 06** · [Next · First steps →](05-first-step.md)

# When does a clue tell you nothing?

Imagine I put a coin in your hand without telling you which coin I picked. You watch it land heads. If you already knew exactly how the coin behaves, the result might tell you nothing about its next flip. If you were still deciding which coin you had, that same head might be quite helpful.

We'll work out what it means for a clue to be useless. Then we'll see why a second observation sometimes deserves much less weight than the first.

## 2.5 Independence of events

### A test you can run in either direction · Definition 2.5.1

Try this invented experiment. Roll a fair die. Let $A$ mean the result is even and $B$ mean the result is at most four.

Before hearing anything, three of the six faces are even. Suppose I tell you that $B$ happened. Cross out the last two faces. Of the four that survive, two are even. You lost one favorable outcome, but you lost other outcomes in exactly the right proportion. Your chance of an even number stayed at half.

That's the idea of **independence**. When you can condition on $B$, the equation $P(A\mid B)=P(A)$ says that learning $B$ leaves your assessment of $A$ unchanged. Multiply both sides by the chance of hearing the clue. We get the product test for independence.

$$
P(A\cap B)=P(A)P(B).
$$

The left side measures the overlap. On the right we multiply the original probabilities of the two events. On our die the overlap consists of the faces two and four. The product is $(3/6)(4/6)=2/6$, which agrees with that count.

The product doesn't change when we swap the letters. Try the reverse question. Among the three even faces, two are at most four. That's the same proportion as four out of six. Independence works in both directions whenever the corresponding conditionals exist.

Why define it with a product when the conditional version seems easier to remember? Suppose $B$ has probability zero. Its overlap with any event also has probability zero because it's a subset of $B$. The product equation still holds. The ratio defining $P(A\mid B)$ would have a zero denominator. The product definition covers that case without requiring us to interpret the ratio.

### Can independent events be disjoint? · Note 2.5.2

**Disjoint** means the events have no outcomes in common. On one die, getting a two and getting a five are disjoint. Learning you got a two settles the question of whether you got a five. Your chance falls from one sixth to zero.

More generally, two disjoint events with positive probabilities have zero overlap and a positive product. They fail the test. Independence usually needs some overlap. The exception for disjoint events is when at least one has probability zero.

Here's a useful check on the multiplication rule from [Lesson 02](02-bayes.md). The rule always lets you multiply $P(B)$ by $P(A\mid B)$ for a possible clue. You can replace the second factor with $P(A)$ only if the events pass the independence test.

### If the clue fails to occur · Proposition 2.5.3

Return to the even faces. Suppose I only tell you that the result exceeded four. The remaining faces are five and six, still half even. Is that a coincidence?

The part of $A$ outside $B$ is what's left after removing the overlap. If $A$ and $B$ are independent, the amount left factors neatly.

$$
P(A\cap B^c)=P(A)-P(A\cap B)=P(A)-P(A)P(B)=P(A)P(B^c).
$$

The superscript $c$ means complement, so the last factor is the chance that $B$ fails to occur. We have proved that $A$ and $B^c$ are independent. Swap the events to complement $A$ instead. Apply the same argument again to complement both. Knowing which answer you got to one yes-or-no question leaves the other question unchanged in all four combinations.

### Three questions about two tosses · Definitions 2.5.4 and 2.5.6

Now toss a fair coin twice, independently. Cover the last column and try to fill it in from just one of the other columns.

| Outcome | First heads, $A$ | Second heads, $B$ | Same result, $C$ |
|---|---|---|---|
| HH | yes | yes | yes |
| HT | yes | no | no |
| TH | no | yes | no |
| TT | no | no | yes |

Each event has probability one half. Each pair overlaps only on HH. So for every pair the intersection has probability one quarter, exactly the product. We call this **pairwise independence**.

What if you learn both $A$ and $B$? There is only one row left, and on that row $C$ is certain. Each clue alone was useless for predicting agreement. Together the two clues settle it.

This is the chapter's Example 2.5.5. To claim **mutual independence** of three events we need all the pair equations and one more test. Compare the probability of all three happening with the product of all three probabilities.

$$
P(A\cap B\cap C)=\frac14,\qquad P(A)P(B)P(C)=\frac18.
$$

The triple fails. The reverse shortcut also fails. A correct triple product alone doesn't guarantee the pairs. For example, take $A$ to be impossible and let $B$ and $C$ both mean heads on a single fair flip. The triple test reads zero equals zero. Meanwhile $B$ and $C$ tell us exactly the same thing.

For a collection of $n$ events, take any group of at least two distinct indices. Call that set of indices $I$. We require the following equality for **every** such group.

$$
P\left(\bigcap_{i\in I}A_i\right)=\prod_{i\in I}P(A_i).
$$

The big intersection means all the selected events occur. The product multiplies their separate chances. With four events we have six pairs and four triples to check, then the full group. The number of tests grows quickly because each new event can join any existing group. When a model *assumes* independent trials, say so explicitly. If the collection is infinite, the requirement is that every finite subcollection passes.

### Independence inside a group · Definition 2.5.7

Imagine that you have filtered a spreadsheet down to rows satisfying evidence $E$. Do the remaining rows still show an association between $A$ and $B$? **Conditional independence given $E$** means the product test passes within those rows. Assume $P(E)\gt 0$.

$$
P(A\cap B\mid E)=P(A\mid E)P(B\mid E).
$$

All three probabilities refer to the same restricted world. If you also know $P(B\mid E)\gt 0$, you can divide to see that $P(A\mid B,E)=P(A\mid E)$.

In Lesson 03 we added evidence to every term of the law of total probability. Why can't we do that to a statement of independence? Total probability is a rule that every probability assignment obeys. Independence describes a particular relationship in a particular population. Filtering rows can change that relationship. The next examples show three different ways this matters.

### A class with random grades · Example 2.5.9

In the book's model, $G$ means that the class rewards effort. Write $W$ for working hard and $A$ for earning the top grade. In the other kind of class, $G^c$, the instructor assigns grades at random regardless of effort.

In that random-grading group, learning $W$ tells you nothing about $A$. To put numbers on the story, imagine a quarter of the grades are top grades, distributed randomly. Among the students who work hard the chance remains a quarter. In the effort-sensitive class imagine that working hard raises your chance above the class average. The same product test would fail there.

The complement result above lets us replace $W$ by $W^c$ *inside the random-grading group*. It gives us no permission to replace the group itself. Conditioning on $G$ and conditioning on $G^c$ pose separate questions.

### A shared coin · Example 2.5.10

Take the hidden coin from Lesson 02. With equal chances we picked a fair coin or a coin that lands heads three quarters of the time. We keep it for both flips. Let $A_1$ and $A_2$ denote heads on the respective flips.

If I tell you the coin identity, the flips are independent by assumption. For instance, for the biased coin two heads have probability $(3/4)^2$. Without that information each single flip has the same marginal probability, the chance you get after averaging over the hidden choice.

$$
P(A_1)=P(A_2)=\frac12\cdot\frac12+\frac12\cdot\frac34=\frac58.
$$

To calculate both heads, first calculate within each coin type and then weight the answers. Each term describes a possible route to HH.

$$
P(A_1,A_2)=\frac12\left(\frac12\right)^2+\frac12\left(\frac34\right)^2=\frac{13}{32}.
$$

The product of the single chances is $25/64$. The actual joint probability is $26/64$. That's a small but real discrepancy. If the first flip is heads we now have $(13/32)/(5/8)=13/20$ for a second head. The first result supplies evidence about the unknown coin, and the coin matters to the second result. Choosing a fresh coin independently each time would remove that connection.

### One phone call · Example 2.5.11

Alice and Bob decide independently whether to call on Friday. Each person can call once and nobody else calls. Suppose each has a chance strictly between zero and one of calling. You get home to a message saying there was exactly one call.

If you learn it was Alice, what is the chance Bob called? Zero. Before identifying the caller, Bob was still a possible source of the one call. These decisions began independently. Filtering to days with exactly one call leaves just the Alice-only and Bob-only possibilities. Knowing which possibility you have rules out the other.

### Why is the baby crying? · Example 2.5.12

The chapter gives a simple model with two possible causes. Hunger $H$ and tiredness $T$ occur independently with probabilities $h$ and $t$. The baby cries, event $C$, whenever at least one is present and only then. Assume neither cause is impossible or certain.

Add the two chances and subtract their overlap. Independence gives the overlap before we observe anything.

$$
c=P(C)=h+t-ht.
$$

Every hungry case survives the crying filter. So does every tired case. The overlap survives as well. All we do to their old probabilities is divide by the same surviving mass $c$.

$$
P(H\mid C)=\frac hc,\qquad P(T\mid C)=\frac tc,\qquad P(H,T\mid C)=\frac{ht}{c}.
$$

Try the lab's invented values $h=t=1/2$. The crying group has mass $3/4$. Its three equally likely possibilities are hungry alone, tired alone and both. Two of those three involve hunger. Two involve tiredness. Only one involves both. The joint chance is $1/3$, whereas multiplying the separate conditional chances gives $4/9$.

Here's the general reason. Multiplying $h/c$ by $t/c$ divides the numerator by $c$ twice. The correct joint probability divides only once. Since $0\lt c\lt 1$, the product is too large. You can see the dependence even without arithmetic. Once you know the baby is crying, ruling out hunger makes tiredness certain under the model.

## 2.6 Coherency of Bayes’ rule

### Should you wait until Friday?

Suppose an experiment produces one report each day. You update your probabilities every evening. A colleague starts with the same information, waits until Friday and uses all the reports at once. Provided you both use the same model and the same evidence, your final probabilities agree. This property is called **coherency**.

The key is how you treat each new observation. Its probability must reflect the information already used. That keeps yesterday's evidence from getting counted again.

### Fred's second positive · Example 2.6.1

Recall the imaginary conditionitis test. The prior probability of disease $D$ is one percent. Each test is positive with probability $0.95$ in the affected group and $0.05$ in the unaffected group. Call the two positive events $T_1$ and $T_2$.

We assume independent test outcomes within **each** status group. This matters for both parts of the fraction. A second positive is possible even for an unaffected person.

Odds compare the probability of disease with the probability of its complement. At the start, the odds are $1/99$. A positive result is $0.95/0.05=19$ times as likely in the affected group. Multiply by that likelihood ratio to get odds of $19/99$ after the first test. To turn odds into a probability, put the favorable weight over the sum of both weights. Here that gives $19/(19+99)=19/118$.

**Use both results at once.** In each status group we can multiply the positive rates because we assumed conditional independence. The odds form of Bayes' rule lets us skip calculating the overall frequency of double positives.

$$
\frac{P(D\mid T_1,T_2)}{P(D^c\mid T_1,T_2)}
=\frac{1}{99}\frac{0.95^2}{0.05^2}=\frac{361}{99}.
$$

**Update one day at a time.** Yesterday's odds already include the first result. To see exactly where the assumption enters, write the second likelihood ratio with yesterday's information still present.

$$
\frac{P(D\mid T_1,T_2)}{P(D^c\mid T_1,T_2)}
=\frac{19}{99}\frac{P(T_2\mid D,T_1)}{P(T_2\mid D^c,T_1)}
=\frac{19}{99}\cdot19=\frac{361}{99}.
$$

The odds agree. They're greater than one, which is fine for odds. The probability is $361/(361+99)=361/460$, or about 78.48%. That's quite a change from about 16.10% after the first positive. Keep the fractions until the end so rounding the first answer doesn't change the second calculation.

### What if the reports are dependent?

Suppose someone forwards an exact copy of Monday's result on Tuesday. Given the first positive, the copy is certain to say positive in either group. The new likelihood ratio is $1/1$. Your odds stay at $19/99$.

Coherency still works. The joint likelihood of two identical copies is simply the likelihood of the original. More generally, by the chain rule the likelihood in the affected group factors as $P(T_1\mid D)P(T_2\mid D,T_1)$. The other group has its own factorization. Divide the two products and you recover the successive updates. Independence just simplifies the second factor when it holds.

### Check yourself

**1.** You roll two independent fair dice. You learn that the sum is seven. Does knowing the first die now help you predict the second?

<details>
<summary>List the possible partners</summary>

Yes. In the group with sum seven, each first face has exactly one possible partner. If the first die shows two, the second must show five. Before you learned the first face, all six second faces were equally likely within that group. This is the same selection effect as the single phone call.

</details>

**2.** In Fred's model a fresh second test is negative. Where do the odds end up after one positive and one negative?

<details>
<summary>Use the likelihood ratio for a negative</summary>

The negative rate is $0.05$ among the affected and $0.95$ among the unaffected. The ratio is $1/19$. Multiply the first posterior odds of $19/99$ by this ratio to get $1/99$. The probability is back to one percent. This cancellation depends on the particular test rates and on the conditional independence assumption.

</details>

[Chapter guide](README.md) · [← Extra evidence](03-extra-evidence.md) · [Next · First steps →](05-first-step.md)

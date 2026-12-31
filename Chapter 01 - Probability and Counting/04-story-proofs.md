[Chapter guide](README.md) · [← Overcounting](03-overcounting.md) · **04 of 05** · [Next · Probability beyond counting →](05-probability.md)

# 1.5 Story proofs

Your club has seven members. You count 35 possible committees of three. A friend gets 105. Before checking the arithmetic, compare one entry from each list.

You wrote “Ana, Bo, Cal.” Your friend wrote “Ana, Bo, Cal, with Bo as captain.” On your list those three names appear together once. On your friend's list they appear together three times, once for each possible captain.

A **story proof** gives two mathematical expressions a common meaning. Pick a set of objects and explain how each expression counts those objects. If both methods include every object exactly once, after any corrections for overcounting, the expressions must agree. A small example can help you find the two methods. To prove an identity, explain why they work for any allowed group size.

## Choosing the complement · Example 1.5.1

Three people from your club will attend a meeting. You send the organizer their names. Someone else sends the names of the four staying home. With the membership list in hand, the organizer can use either message to find out who's coming.

Cross off the three attending. The four names left over form the **complement** of the group attending. Cross those four names off a fresh list and you get the original three back.

Each list of three corresponds to exactly one list of four, and the reverse holds too. The counts agree.

$$
\binom{7}{3}=\frac{7\cdot6\cdot5}{3\cdot2\cdot1}
=35=\binom{7}{4}.
$$

In a club of $n$ members, choosing $k$ to attend leaves $n-k$ at home. The same pairing of lists works for every $0\le k\le n$, which proves

$$
\binom{n}{k}=\binom{n}{n-k}.
$$

Even $k=0$ works. There's one empty attendance list, and its complement lists everyone in the club.

## The team captain · Example 1.5.2

Now use your friend's rule. Write the three team members in any order and put a star beside the captain. Moving the star from Bo to Ana changes the result. Moving Ana's name and her star to the top of the list changes nothing.

**Pick the captain first.** Any of the seven members can lead. For each captain you need two teammates from the remaining six. That gives $\binom{6}{2}=6\cdot5/2=15$ choices of teammates and $7\cdot15=105$ results.

**Pick the team first.** You have $\binom{7}{3}=35$ teams. On each team you can put the star beside any of the three names. That gives $35\cdot3=105$ results again.

Both methods produce every team with a captain once. For example, take Ana, Bo and Cal with Bo as captain. The first method must pick Bo and then the pair Ana and Cal. The second must pick those three people and then mark Bo.

For a team of size $k$ from $n$ members, choosing the captain first leaves $k-1$ seats and $n-1$ candidates. Choosing the team first leaves $k$ choices for the star. So

$$
n\binom{n-1}{k-1}=k\binom{n}{k},\qquad 1\le k\le n.
$$

The lower bound matters. An empty team has nobody to mark. And multiplying the number of teams by $n$ would let you choose someone outside the team as captain. In the club of seven that would mean four invalid choices for each team of three.

## Vandermonde's identity · Example 1.5.3

A student organization has four juniors and five seniors. How many three-person committees can it form?

You could pick any three of the nine students. That gives $\binom{9}{3}=9\cdot8\cdot7/6=84$. You can also sort the committees by the number of juniors they include.

For a committee with exactly one junior, choose one of the four juniors and a pair of seniors. There are $\binom{5}{2}=10$ senior pairs. Each junior can join any of them, so this case gives $4\cdot10=40$ committees.

| Juniors on the committee | Seniors needed | Ways to form the committee |
|---:|---:|---:|
| 0 | 3 | $\binom{4}{0}\binom{5}{3}=1\cdot10=10$ |
| 1 | 2 | $\binom{4}{1}\binom{5}{2}=4\cdot10=40$ |
| 2 | 1 | $\binom{4}{2}\binom{5}{1}=6\cdot5=30$ |
| 3 | 0 | $\binom{4}{3}\binom{5}{0}=4\cdot1=4$ |

A committee has exactly one junior count, so it belongs to one row. The rows cover every possibility. Multiply within each row and add across the rows.

$$
10+40+30+4=84=\binom{9}{3}.
$$

Now suppose there are $m$ juniors and $n$ seniors. To fill a committee of $k$ seats with exactly $j$ juniors, choose $j$ of the $m$ juniors and $k-j$ of the $n$ seniors. The number of committees in that row is $\binom{m}{j}\binom{n}{k-j}$. Add one row for each $j$ from 0 to $k$ to get **Vandermonde's identity**.

$$
\binom{m+n}{k}=\sum_{j=0}^{k}\binom{m}{j}\binom{n}{k-j}.
$$

The $\sum$ sign tells you to add the row counts. If a row asks for more people than a group contains, that binomial coefficient is zero. For example, with only two juniors, the row for three juniors contributes $\binom{2}{3}\binom{5}{0}=0$.

Use the left side if you only need the total. The right side helps when you have a restriction. If both years must have a seat in the original example, keep the middle two rows. You get $40+30=70$ committees.

The Python notebook uses three juniors and four seniors. Try rebuilding the table with those numbers. The rows should give $4+18+12+1=35$, which agrees with $\binom{7}{3}=35$.

## Partnerships · Example 1.5.4

Six students need lab partners. Each person must belong to one pair. Swapping the two names in a pair changes nothing, and neither does reading the three pairs in a different order.

**Line everyone up.** There are $6!=720$ lines. Pair the first two students, the next two and the last two. How many lines produce a given set of pairs?

The three pairs can appear in $3!=6$ orders. Within each pair either student can stand first, giving $2\cdot2\cdot2=2^3=8$ choices for each order of pairs. Each set of partnerships comes from $6\cdot8=48$ lines. Divide by 48.

$$
\frac{6!}{2^3\cdot3!}=\frac{720}{48}=15.
$$

**Choose partners one at a time.** Number the students. Student 1 has five possible partners. Cross both names off. The student with the smallest remaining number has three possible partners. The last two must work together, so you get $5\cdot3\cdot1=15$.

Why use the smallest remaining number? It fixes who chooses next. Given a finished list, you can retrace the choices in just one order. If any student could start, different sequences could give the same partnerships.

For $2n$ distinct people forming $n$ pairs, with $n\ge1$, there are $(2n)!$ lines. Divide by $2^n$ for the swaps inside pairs and by $n!$ for the order of the pairs. With the second method, the first person has $2n-1$ choices. Each new pair removes two people, so the next count is $2n-3$, and the last is 1. Both methods count the same partnerships.

$$
\frac{(2n)!}{2^n n!}=(2n-1)(2n-3)\cdots3\cdot1.
$$

What if each pair needs a numbered workstation? Assign the first pair in line to station 1, the second to station 2 and so on. The order of the pairs now matters. Keep the $n!$ arrangements and divide only by $2^n$. For six students at three stations that gives $720/8=90$ assignments.

## Check yourself

Eight students are forming pairs. How many sets of partnerships can they make? How many remain if Ana and Bo must work together?

<details>
<summary>Start with Ana's choice of partner</summary>

Ana has seven possible partners. Each choice leaves the six-person problem with 15 solutions. That gives $7\cdot15=105$ sets of partnerships.

If Ana and Bo must work together, set that pair aside first. The other six students can form pairs in 15 ways.

Suppose all 105 sets of partnerships are equally likely. Then the probability that Ana gets Bo is $15/105=1/7$. That agrees with the symmetry of Ana's seven possible partners.

</details>

The count of 105 tells you how many arrangements are possible. To turn it into a probability, we made an assumption about how the students pair up. The next lesson looks at what happens when some outcomes have more weight than others.

[Chapter guide](README.md) · [← Overcounting](03-overcounting.md) · [Next · Probability beyond counting →](05-probability.md)

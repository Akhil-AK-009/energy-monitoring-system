# Read input values
X = int(input())
A, B = map(int, input().split())

# Check if Bob can buy both fruits
if X >= A + B:
    print("Yes")
else:
    print("No")
/* Editorials for the 57 bundled HSG-OJ problems.
   Keep examples sourced from each problem record so the explanation always
   uses the exact sample currently shown on the statement tab. */
(function () {
    const common = (analysis, naive, naiveComplexity, steps, complexity, code, note = '') => ({
        analysis, naive, naiveComplexity, steps: steps.map(text => ({ text })), complexity, code, note
    });
    const solutions = {};
    const put = (id, value) => {
        solutions[`prob_${String(id).padStart(2, '0')}`] = value;
        solutions[`prob_${id}`] = value;
    };
    const cpp = {};

    cpp[1] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    long long giaNhoNhat=a[0], ans=-1;
    for (int i=1; i<n; i++) {
        ans=max(ans,a[i]-giaNhoNhat);
        giaNhoNhat=min(giaNhoNhat,a[i]);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[2] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    long long tong=0;
    for (int i=0; i<n; i++) { cin >> a[i]; tong+=a[i]; }
    long long trai=0, ans=-1;
    for (int i=0; i<n; i++) {
        if (trai==tong-trai-a[i]) { ans=i+1; break; }
        trai+=a[i];
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[3] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    unordered_map<long long,int> cnt;
    for (int i=0; i<n; i++) { long long x; cin >> x; cnt[x]++; }
    long long giaTri=0; int nhieuNhat=0;
    for (auto p:cnt) if (p.second>nhieuNhat || (p.second==nhieuNhat && p.first<giaTri)) {
        giaTri=p.first; nhieuNhat=p.second;
    }
    cout << giaTri << " " << nhieuNhat << "\\n";
    return 0;
}`;
    cpp[4] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int m,n;
    cin >> m >> n;
    vector<vector<long long>> a(m,vector<long long>(n,0));
    for (int i=0; i<m; i++) for (int j=0; j<n; j++) cin >> a[i][j];
    int ans=0;
    for (int i=0; i<m; i++) for (int j=0; j<n; j++) {
        bool lonNhat=true;
        if (i>0 && a[i][j]<=a[i-1][j]) lonNhat=false;
        if (i+1<m && a[i][j]<=a[i+1][j]) lonNhat=false;
        if (j>0 && a[i][j]<=a[i][j-1]) lonNhat=false;
        if (j+1<n && a[i][j]<=a[i][j+1]) lonNhat=false;
        if (lonNhat) ans++;
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[5] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> hang(n,0), cot(n,0);
    for (int i=0; i<n; i++) for (int j=0; j<n; j++) {
        long long x; cin >> x; hang[i]+=x; cot[j]+=x;
    }
    unordered_map<long long,long long> cnt;
    for (int j=0; j<n; j++) cnt[cot[j]]++;
    long long ans=0;
    for (int i=0; i<n; i++) ans+=cnt[hang[i]];
    cout << ans << "\\n";
    return 0;
}`;
    cpp[6] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int m,n,k;
    cin >> m >> n >> k;
    vector<vector<int>> check(m+1,vector<int>(n+1,0));
    for (int t=0; t<k; t++) {
        int r,c; cin >> r >> c;
        for (int i=max(1,r-1); i<=min(m,r+1); i++)
            for (int j=max(1,c-1); j<=min(n,c+1); j++) check[i][j]=1;
    }
    int ans=0;
    for (int i=1; i<=m; i++) for (int j=1; j<=n; j++) ans+=check[i][j];
    cout << ans << "\\n";
    return 0;
}`;
    cpp[7] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m; long long k;
    cin >> n >> m >> k;
    vector<long long> a(n),b(m);
    for (int i=0; i<n; i++) cin >> a[i];
    for (int i=0; i<m; i++) cin >> b[i];
    sort(a.begin(),a.end()); sort(b.begin(),b.end());
    int i=0,j=0,ans=0;
    while (i<n && j<m) {
        if (llabs(a[i]-b[j])<=k) { ans++; i++; j++; }
        else if (a[i]<b[j]) i++;
        else j++;
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[8] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long s;
    cin >> n >> s;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    int l=0,r=n-1; long long ans=-1;
    while (l<r) {
        long long tong=a[l]+a[r];
        if (tong<=s) { ans=max(ans,tong); l++; }
        else r--;
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[9] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m; cin >> n >> m;
    vector<long long> a(n),b(m),c;
    for (int i=0; i<n; i++) cin >> a[i];
    for (int i=0; i<m; i++) cin >> b[i];
    int i=0,j=0;
    while (i<n && j<m) { if (a[i]<=b[j]) c.push_back(a[i++]); else c.push_back(b[j++]); }
    while (i<n) c.push_back(a[i++]);
    while (j<m) c.push_back(b[j++]);
    for (int i=0; i<(int)c.size(); i++) cout << c[i] << (i+1==(int)c.size()?'\\n':' ');
    return 0;
}`;
    cpp[10] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    unordered_map<long long,int> last;
    int trai=0,ans=0;
    for (int phai=0; phai<n; phai++) {
        if (last.count(a[phai]) && last[a[phai]]>=trai) trai=last[a[phai]]+1;
        last[a[phai]]=phai;
        ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[11] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    long long tong=0; for (int i=0; i<k; i++) tong+=a[i];
    long long ans=tong; int viTri=1;
    for (int i=k; i<n; i++) {
        tong+=a[i]-a[i-k];
        if (tong>ans) { ans=tong; viTri=i-k+2; }
    }
    cout << ans << " " << viTri << "\\n";
    return 0;
}`;
    cpp[12] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long s; cin >> n >> s;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    int trai=0,ans=n+1; long long tong=0;
    for (int phai=0; phai<n; phai++) {
        tong+=a[phai];
        while (tong>=s) { ans=min(ans,phai-trai+1); tong-=a[trai]; trai++; }
    }
    cout << (ans==n+1?0:ans) << "\\n";
    return 0;
}`;
    cpp[13] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q; cin >> n >> q;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    while (q--) {
        long long x; cin >> x;
        cout << a.end()-lower_bound(a.begin(),a.end(),x) << "\\n";
    }
    return 0;
}`;
    cpp[14] = `#include <bits/stdc++.h>
using namespace std;
bool check(vector<long long>& a,int k,long long gioiHan) {
    int ngay=1; long long tong=0;
    for (int i=0; i<(int)a.size(); i++) {
        if (tong+a[i]>gioiHan) { ngay++; tong=0; }
        tong+=a[i];
    }
    return ngay<=k;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    vector<long long> a(n); long long l=0,r=0;
    for (int i=0; i<n; i++) { cin >> a[i]; l=max(l,a[i]); r+=a[i]; }
    long long ans=r;
    while (l<=r) { long long mid=l+(r-l)/2; if (check(a,k,mid)) { ans=mid; r=mid-1; } else l=mid+1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[15] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long m; cin >> n >> m;
    vector<long long> a(n); long long caoNhat=0;
    for (int i=0; i<n; i++) { cin >> a[i]; caoNhat=max(caoNhat,a[i]); }
    long long l=0,r=caoNhat,ans=0;
    while (l<=r) {
        long long mid=l+(r-l)/2,tong=0;
        for (int i=0; i<n; i++) if (a[i]>mid) tong+=a[i]-mid;
        if (tong>=m) { ans=mid; l=mid+1; } else r=mid-1;
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[16] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long x; cin >> n >> x;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    long long ans=upper_bound(a.begin(),a.end(),x)-lower_bound(a.begin(),a.end(),x);
    cout << ans << "\\n";
    return 0;
}`;
    cpp[17] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long l,r; cin >> n >> l >> r;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    long long ans=upper_bound(a.begin(),a.end(),r)-lower_bound(a.begin(),a.end(),l);
    cout << ans << "\\n";
    return 0;
}`;
    cpp[18] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q; cin >> n >> q;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    while (q--) {
        long long x; cin >> x;
        auto it=lower_bound(a.begin(),a.end(),x);
        cout << (it==a.end()?-1:*it) << "\\n";
    }
    return 0;
}`;
    cpp[19] = `#include <bits/stdc++.h>
using namespace std;
bool check(vector<long long>& a,long long k,long long t) {
    long long cnt=0;
    for (int i=0; i<(int)a.size(); i++) { cnt+=t/a[i]; if (cnt>=k) return true; }
    return false;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long k; cin >> n >> k;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    long long l=0,r=*min_element(a.begin(),a.end())*k,ans=r;
    while (l<=r) { long long mid=l+(r-l)/2; if (check(a,k,mid)) { ans=mid; r=mid-1; } else l=mid+1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[20] = `#include <bits/stdc++.h>
using namespace std;
bool check(vector<long long>& a,int k,long long d) {
    int cnt=1; long long cuoi=a[0];
    for (int i=1; i<(int)a.size(); i++) if (a[i]-cuoi>=d) { cnt++; cuoi=a[i]; }
    return cnt>=k;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    long long l=0,r=a.back()-a.front(),ans=0;
    while (l<=r) { long long mid=l+(r-l)/2; if (check(a,k,mid)) { ans=mid; l=mid+1; } else r=mid-1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[21] = `#include <bits/stdc++.h>
using namespace std;
bool check(long long n,long long k,long long x) {
    long long tong=0;
    for (long long i=1; i<=n; i++) { tong+=x/i; if (tong>=k) return true; }
    return false;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    long long n,k; cin >> n >> k;
    long long l=1,r=k,ans=k;
    while (l<=r) { long long mid=l+(r-l)/2; if (check(n,k,mid)) { ans=mid; r=mid-1; } else l=mid+1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[22] = `#include <bits/stdc++.h>
using namespace std;
bool check(vector<long long>& a,int k,long long gioiHan) {
    int doan=1; long long tong=0;
    for (int i=0; i<(int)a.size(); i++) { if (tong+a[i]>gioiHan) { doan++; tong=0; } tong+=a[i]; }
    return doan<=k;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    vector<long long> a(n); long long l=0,r=0;
    for (int i=0; i<n; i++) { cin >> a[i]; l=max(l,a[i]); r+=a[i]; }
    long long ans=r;
    while (l<=r) { long long mid=l+(r-l)/2; if (check(a,k,mid)) { ans=mid; r=mid-1; } else l=mid+1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[23] = cpp[22].replaceAll('gioiHan','gioiHan').replace('int n,k; cin >> n >> k;', 'int n,k; cin >> n >> k;');
    cpp[24] = `#include <bits/stdc++.h>
using namespace std;
bool check(vector<long long>& a,int k,long long r) {
    int tram=0,i=0,n=a.size();
    while (i<n) { tram++; long long viTri=a[i]+r; while (i<n && a[i]<=viTri) i++; long long phuDen=a[i-1]+r; while (i<n && a[i]<=phuDen) i++; }
    return tram<=k;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    long long l=0,r=a.back()-a.front(),ans=r;
    while (l<=r) { long long mid=l+(r-l)/2; if (check(a,k,mid)) { ans=mid; r=mid-1; } else l=mid+1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[25] = cpp[12].replace('int n; long long s; cin >> n >> s;', 'int n; long long s; cin >> n >> s;');
    cpp[26] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    long long tong=0,ans=-1; int hong=0;
    for (int i=0; i<n; i++) {
        tong+=a[i]; if (a[i]<0) hong++;
        if (i>=k) { tong-=a[i-k]; if (a[i-k]<0) hong--; }
        if (i>=k-1 && hong==0) ans=max(ans,tong);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[27] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m; cin >> n >> m;
    string s; cin >> s;
    string v=s+s; vector<int> cnt(26,0);
    int trai=0,ans=0;
    for (int phai=0; phai<(int)v.size(); phai++) {
        cnt[v[phai]-'a']++;
        while (phai-trai+1>m || cnt[v[phai]-'a']>1) cnt[v[trai++]-'a']--;
        if (trai<n) ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[28] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long x; cin >> n >> x;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    int trai=0,ans=0; long long tong=0;
    for (int phai=0; phai<n; phai++) {
        tong+=a[phai];
        while (tong>x) tong-=a[trai++];
        ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[29] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k;
    string s; cin >> s;
    int ans=n+1;
    for (int loai=1; loai<=26; loai++) {
        vector<int> cnt(26,0); int trai=0,khongDu=0,khacLoai=0;
        for (int phai=0; phai<n; phai++) {
            int c=s[phai]-'A'; if (cnt[c]==0) khacLoai++; if (cnt[c]<k) khongDu++; cnt[c]++;
            while (khacLoai>loai) { int d=s[trai++]-'A'; if (cnt[d]<=k) khongDu--; cnt[d]--; if (cnt[d]==0) khacLoai--; }
            while (khacLoai==loai && khongDu==0) { ans=min(ans,phai-trai+1); int d=s[trai++]-'A'; if (cnt[d]<=k) khongDu++; cnt[d]--; if (cnt[d]==0) khacLoai--; }
        }
    }
    cout << (ans==n+1?-1:ans) << "\\n";
    return 0;
}`;
    cpp[30] = `#include <bits/stdc++.h>
using namespace std;
long long atMost(vector<long long>& a,long long gioiHan) {
    if (gioiHan<0) return 0;
    int trai=0; long long tong=0,cnt=0;
    for (int phai=0; phai<(int)a.size(); phai++) { tong+=a[phai]; while (tong>gioiHan) tong-=a[trai++]; cnt+=phai-trai+1; }
    return cnt;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long u,v; cin >> n >> u >> v;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    cout << atMost(a,v)-atMost(a,u-1) << "\\n";
    return 0;
}`;
    cpp[31] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    string s,t; cin >> s >> t;
    int n=s.size(),m=t.size(); vector<int> cnt(26,0),need(26,0),ans;
    for (char c:t) need[c-'a']++;
    for (int i=0; i<m; i++) cnt[s[i]-'a']++;
    for (int i=0; i+m<=n; i++) { if (cnt==need) ans.push_back(i); if (i+m<n) { cnt[s[i]-'a']--; cnt[s[i+m]-'a']++; } }
    cout << ans.size() << "\\n"; for (int i=0; i<(int)ans.size(); i++) cout << ans[i] << (i+1==(int)ans.size()?'\\n':' ');
    if (ans.empty()) cout << "\\n";
    return 0;
}`;
    cpp[32] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long d; cin >> n >> d;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    deque<int> maxQ,minQ; int trai=0,ans=0;
    for (int phai=0; phai<n; phai++) {
        while (!maxQ.empty() && a[maxQ.back()]<=a[phai]) maxQ.pop_back(); maxQ.push_back(phai);
        while (!minQ.empty() && a[minQ.back()]>=a[phai]) minQ.pop_back(); minQ.push_back(phai);
        while (a[maxQ.front()]-a[minQ.front()]>d) { trai++; if (maxQ.front()<trai) maxQ.pop_front(); if (minQ.front()<trai) minQ.pop_front(); }
        ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[33] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k; string s; cin >> s;
    string v=s+s; vector<int> cnt(26,0); int trai=0,loai=0,ans=0;
    for (int phai=0; phai<(int)v.size(); phai++) { if (cnt[v[phai]-'a']++==0) loai++;
        while (loai>k || phai-trai+1>n) { if (--cnt[v[trai++]-'a']==0) loai--; }
        if (trai<n) ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[34] = `#include <bits/stdc++.h>
using namespace std;
long long atMost(vector<long long>& a,long long m,int k) {
    if (k<0) return 0; int trai=0,chiaHet=0; long long cnt=0;
    for (int phai=0; phai<(int)a.size(); phai++) { if (a[phai]%m==0) chiaHet++; while (chiaHet>k) { if (a[trai++]%m==0) chiaHet--; } cnt+=phai-trai+1; }
    return cnt;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; long long m; cin >> n >> m >> k;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    cout << atMost(a,m,k)-atMost(a,m,k-1) << "\\n";
    return 0;
}`;
    cpp[35] = `#include <bits/stdc++.h>
using namespace std;
long long atMost(vector<long long>& a,int k) {
    if (k<0) return 0; unordered_map<long long,int> cnt; int trai=0,loai=0; long long dem=0;
    for (int phai=0; phai<(int)a.size(); phai++) { if (cnt[a[phai]]++==0) loai++; while (loai>k) { if (--cnt[a[trai++]]==0) loai--; } dem+=phai-trai+1; }
    return dem;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k; vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    cout << atMost(a,k)-atMost(a,k-1) << "\\n";
    return 0;
}`;
    cpp[36] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k; string s; cin >> s; int ans=0;
    for (char kyTu='a'; kyTu<='z'; kyTu++) { int trai=0,khac=0;
        for (int phai=0; phai<n; phai++) { if (s[phai]!=kyTu) khac++; while (khac>k) { if (s[trai++]!=kyTu) khac--; } ans=max(ans,phai-trai+1); }
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[37] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,w,c; long long t; cin >> n >> w >> c >> t;
    vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    long long tong=0; int chan=0,ans=0;
    for (int i=0; i<n; i++) { tong+=a[i]; if (a[i]%2==0) chan++;
        if (i>=w) { tong-=a[i-w]; if (a[i-w]%2==0) chan--; }
        if (i>=w-1 && chan>=c && tong<=t) ans++;
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[38] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k; vector<long long> a(n); for (int i=0; i<n; i++) cin >> a[i];
    int trai=0,chan=0; long long ans=0;
    for (int phai=0; phai<n; phai++) { if (a[phai]%2==0) chan++; while (chan>k) { if (a[trai++]%2==0) chan--; } ans+=phai-trai+1; }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[39] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long s; cin >> n >> s; vector<long long> a(n); long long tongVong=0;
    for (int i=0; i<n; i++) { cin >> a[i]; tongVong+=a[i]; }
    if (tongVong<s) { cout << -1 << "\\n"; return 0; }
    long long vong=s/tongVong, mucTieu=s%tongVong;
    if (mucTieu==0) { cout << vong*n << "\\n"; return 0; }
    int trai=0; long long tong=0; int doDai=n+1;
    for (int phai=0; phai<2*n; phai++) { tong+=a[phai%n]; while (tong>=mucTieu) { doDai=min(doDai,phai-trai+1); tong-=a[trai%n]; trai++; } }
    cout << vong*n+doDai << "\\n";
    return 0;
}`;
    cpp[40] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k; string s; cin >> s; int ans=0;
    for (char dau='a'; dau<='z'; dau++) { int trai=0,khac=0;
        for (int phai=0; phai<n; phai++) { if (s[phai]!=dau) khac++; while (khac>k) { if (s[trai++]!=dau) khac--; } ans=max(ans,phai-trai+1); }
    }
    cout << ans << "\\n";
    return 0;
}`;
    cpp[41] = `#include <bits/stdc++.h>
using namespace std;
struct Viec { long long a,b; };
bool cmpA(Viec x,Viec y) { if (x.a!=y.a) return x.a<y.a; return x.b<y.b; }
bool cmpB(Viec x,Viec y) { return x.b>y.b; }
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n; vector<Viec> truoc,sau;
    for (int i=0; i<n; i++) { Viec v; cin >> v.a >> v.b; if (v.a<=v.b) truoc.push_back(v); else sau.push_back(v); }
    sort(truoc.begin(),truoc.end(),cmpA); sort(sau.begin(),sau.end(),cmpB);
    vector<Viec> lich=truoc; for (int i=0; i<(int)sau.size(); i++) lich.push_back(sau[i]);
    long long mayA=0,mayB=0;
    for (int i=0; i<n; i++) { mayA+=lich[i].a; mayB=max(mayB,mayA)+lich[i].b; }
    cout << mayB << "\\n";
    return 0;
}`;
    cpp[42] = `#include <bits/stdc++.h>
using namespace std;
struct SanPham { long long a,b,c; };
struct ThuTu { long long x,y; int id; };
bool cmp(ThuTu u,ThuTu v) { if (u.x!=v.x) return u.x<v.x; return u.y<v.y; }
bool cmpSau(ThuTu u,ThuTu v) { if (u.y!=v.y) return u.y>v.y; return u.x>v.x; }
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n; vector<SanPham> sp(n); vector<ThuTu> truoc,sau;
    for (int i=0; i<n; i++) { cin >> sp[i].a >> sp[i].b >> sp[i].c; ThuTu t={sp[i].a+sp[i].b,sp[i].b+sp[i].c,i}; if (t.x<=t.y) truoc.push_back(t); else sau.push_back(t); }
    sort(truoc.begin(),truoc.end(),cmp); sort(sau.begin(),sau.end(),cmpSau);
    vector<int> lich; for (int i=0;i<(int)truoc.size();i++) lich.push_back(truoc[i].id); for (int i=0;i<(int)sau.size();i++) lich.push_back(sau[i].id);
    long long A=0,B=0,C=0; for (int i=0;i<n;i++) { auto v=sp[lich[i]]; A+=v.a; B=max(A,B)+v.b; C=max(B,C)+v.c; }
    cout << C << "\\n";
    return 0;
}`;
    cpp[43] = cpp[41].replace('struct Viec { long long a,b; };','struct Viec { long long a,b; };');
    cpp[44] = `#include <bits/stdc++.h>
using namespace std;
struct Viec { long long t,d; };
bool cmp(Viec x,Viec y) { return x.d<y.d; }
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n; vector<Viec> a(n); for (int i=0;i<n;i++) cin >> a[i].t >> a[i].d;
    sort(a.begin(),a.end(),cmp); priority_queue<long long> pq; long long tong=0;
    for (int i=0;i<n;i++) { tong+=a[i].t; pq.push(a[i].t); if (tong>a[i].d) { tong-=pq.top(); pq.pop(); } }
    cout << pq.size() << "\\n";
    return 0;
}`;
    cpp[45] = `#include <bits/stdc++.h>
using namespace std;
struct NhiemVu { long long can,doi; };
bool cmpTang(NhiemVu x,NhiemVu y) { return x.can<y.can; }
bool cmpGiam(NhiemVu x,NhiemVu y) { return x.can-x.doi>y.can-y.doi; }
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; long long nangLuong; cin >> n >> nangLuong; vector<NhiemVu> tang,giam;
    for (int i=0;i<n;i++) { NhiemVu v; cin >> v.can >> v.doi; if(v.doi<=0)tang.push_back(v); else giam.push_back(v); }
    sort(tang.begin(),tang.end(),cmpTang); sort(giam.begin(),giam.end(),cmpGiam);
    vector<NhiemVu> lich=tang; for(int i=0;i<(int)giam.size();i++)lich.push_back(giam[i]);
    for(int i=0;i<n;i++){if(nangLuong<lich[i].can){cout<<"NO\\n";return 0;}nangLuong-=lich[i].doi;if(nangLuong<0){cout<<"NO\\n";return 0;}}
    cout << "YES\\n"; return 0;
}`;
    cpp[46] = `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,k; cin >> n >> k; priority_queue<long long,vector<long long>,greater<long long>> pq;
    for(int i=0;i<n;i++){long long x;cin>>x;pq.push(x);} if(n==1){cout<<0<<"\\n";return 0;}
    while((pq.size()-1)%(k-1)!=0)pq.push(0);
    long long ans=0;
    while(pq.size()>1){long long tong=0;for(int i=0;i<k;i++){tong+=pq.top();pq.pop();}ans+=tong;pq.push(tong);}
    cout<<ans<<"\\n";return 0;
}`;
    cpp[47] = `#include <bits/stdc++.h>
using namespace std;
struct Doan { long long l,r; };
bool cmp(Doan x,Doan y){if(x.l!=y.l)return x.l<y.l;return x.r>y.r;}
int main(){
    ios_base::sync_with_stdio(false); cin.tie(nullptr);
    int n; long long L,R; cin>>n>>L>>R; vector<Doan>a(n); for(int i=0;i<n;i++)cin>>a[i].l>>a[i].r; sort(a.begin(),a.end(),cmp);
    long long daPhu=L; int i=0,ans=0;
    while(daPhu<R){long long xaNhat=daPhu;while(i<n&&a[i].l<=daPhu){xaNhat=max(xaNhat,a[i].r);i++;}if(xaNhat==daPhu){cout<<-1<<"\\n";return 0;}daPhu=xaNhat;ans++;}
    cout<<ans<<"\\n";return 0;
}`;
    cpp[48] = `#include <bits/stdc++.h>
using namespace std;
struct CongViec { int han; long long thuong; };
bool cmp(CongViec x,CongViec y){return x.han<y.han;}
int main(){
    ios_base::sync_with_stdio(false); cin.tie(nullptr);
    int n;cin>>n;vector<CongViec>a(n);for(int i=0;i<n;i++)cin>>a[i].han>>a[i].thuong;sort(a.begin(),a.end(),cmp);
    priority_queue<long long,vector<long long>,greater<long long>> pq;
    for(int i=0;i<n;i++){pq.push(a[i].thuong);if((int)pq.size()>a[i].han)pq.pop();}
    long long ans=0;while(!pq.empty()){ans+=pq.top();pq.pop();}cout<<ans<<"\\n";return 0;
}`;
    cpp[49] = `#include <bits/stdc++.h>
using namespace std;
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    int n;long long s;cin>>n>>s;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];sort(a.begin(),a.end());
    int l=0,r=n-1,ans=0;while(l<=r){if(a[l]+a[r]<=s)l++;r--;ans++;}cout<<ans<<"\\n";return 0;
}`;
    cpp[50] = `#include <bits/stdc++.h>
using namespace std;
struct Doan { int l,r; };
bool cmp(Doan x,Doan y){if(x.l!=y.l)return x.l<y.l;return x.r>y.r;}
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    int n;cin>>n;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];vector<int>L(n),R(n),st;
    for(int i=0;i<n;i++){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();L[i]=st.empty()?0:st.back()+1;st.push_back(i);}st.clear();
    for(int i=n-1;i>=0;i--){while(!st.empty()&&a[st.back()]>a[i])st.pop_back();R[i]=st.empty()?n-1:st.back()-1;st.push_back(i);}
    vector<Doan>d(n);for(int i=0;i<n;i++)d[i]={L[i],R[i]};sort(d.begin(),d.end(),cmp);int x=0,i=0,ans=0;
    while(x<n){int xaNhat=x;while(i<n&&d[i].l<=x){xaNhat=max(xaNhat,d[i].r+1);i++;}if(xaNhat==x){cout<<-1<<"\\n";return 0;}x=xaNhat;ans++;}
    cout<<ans<<"\\n";return 0;
}`;
    cpp[51] = `#include <bits/stdc++.h>
using namespace std;
struct CuocHop{long long batDau,ketThuc;};
bool cmp(CuocHop x,CuocHop y){if(x.ketThuc!=y.ketThuc)return x.ketThuc<y.ketThuc;return x.batDau<y.batDau;}
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    int n;cin>>n;vector<CuocHop>a(n);for(int i=0;i<n;i++)cin>>a[i].batDau>>a[i].ketThuc;sort(a.begin(),a.end(),cmp);
    long long cuoi=LLONG_MIN;int ans=0;for(int i=0;i<n;i++)if(a[i].batDau>=cuoi){ans++;cuoi=a[i].ketThuc;}cout<<ans<<"\\n";return 0;
}`;
    cpp[52] = cpp[44];
    cpp[53] = cpp[49];
    cpp[54] = `#include <bits/stdc++.h>
using namespace std;
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    int n;cin>>n;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];sort(a.begin(),a.end());
    long long cho=0,ans=0;for(int i=0;i<n;i++){ans+=cho;cho+=a[i];}cout<<ans<<"\\n";return 0;
}`;
    cpp[55] = `#include <bits/stdc++.h>
using namespace std;
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    long long D,L;int n;cin>>D>>L>>n;vector<long long>a(n+1);for(int i=0;i<n;i++)cin>>a[i];a[n]=D;
    long long viTri=0;int ans=0,i=0;
    while(viTri+L<D){long long xaNhat=viTri;while(i<=n&&a[i]<=viTri+L){xaNhat=a[i];i++;}if(xaNhat==viTri){cout<<-1<<"\\n";return 0;}viTri=xaNhat;if(viTri<D)ans++;}
    cout<<ans<<"\\n";return 0;
}`;
    cpp[56] = `#include <bits/stdc++.h>
using namespace std;
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    int n,m;cin>>n>>m;vector<long long>can(n),banh(m);for(int i=0;i<n;i++)cin>>can[i];for(int i=0;i<m;i++)cin>>banh[i];sort(can.begin(),can.end());sort(banh.begin(),banh.end());
    int i=0,j=0,ans=0;while(i<n&&j<m){if(banh[j]>=can[i]){ans++;i++;j++;}else j++;}cout<<ans<<"\\n";return 0;
}`;
    cpp[57] = `#include <bits/stdc++.h>
using namespace std;
int main(){
    ios_base::sync_with_stdio(false);cin.tie(nullptr);
    int n;long long x;cin>>n>>x;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];sort(a.begin(),a.end());
    int cnt=0;long long tong=0;for(int i=0;i<n;i++){if(tong+a[i]<=x){tong+=a[i];cnt++;}else break;}cout<<cnt<<"\\n";return 0;
}`;

    const detail = {
        1:['Muốn mua trước rồi bán sau nên với mỗi ngày bán, chỉ cần biết giá thấp nhất ở những ngày trước đó.','Thử mọi cặp ngày mua-bán và lấy lãi lớn nhất.','O(N^2)','Duyệt từ trái sang phải, cập nhật giá nhỏ nhất đã gặp. Mỗi giá bán tạo lãi a[i]-minTrước; giữ giá trị lớn nhất.','O(N) thời gian, O(1) bộ nhớ.','Nếu không có lãi dương, đáp án là -1 theo quy ước của bài.'],
        2:['Tại vị trí cân bằng, tổng bên trái bằng tổng bên phải. Tổng bên phải tính được từ tổng toàn dãy trừ phần trái và giá trị hiện tại.','Với từng vị trí, cộng lại riêng toàn bộ phần bên trái và bên phải.','O(N^2)','Tính tổng toàn dãy một lần; khi đi qua mỗi vị trí giữ tổng trái, từ đó suy ra tổng phải.','O(N) thời gian, O(N) bộ nhớ để lưu dãy.'],
        3:['Ta cần tần suất lớn nhất; nếu hòa, chọn giá trị nhỏ nhất. Bảng đếm gom các số giống nhau thành một nhóm.','Với mỗi phần tử, đếm số lần nó xuất hiện bằng cách quét cả dãy.','O(N^2)','Đếm mỗi giá trị một lần bằng unordered_map, sau đó duyệt các cặp (giá trị, tần suất) và xử lý điều kiện hòa.','O(N) trung bình thời gian, O(N) bộ nhớ.'],
        4:['Một ô là đỉnh cục bộ nếu lớn hơn nghiêm ngặt mọi ô kề cạnh còn nằm trong ma trận. Mỗi ô chỉ cần so sánh tối đa bốn hướng.','Với từng ô, quét toàn bộ ma trận để tìm các ô kề và so sánh.','O((MN)^2)','Duyệt từng ô, kiểm tra trực tiếp trên, dưới, trái, phải nếu vị trí đó tồn tại.','O(MN) thời gian, O(MN) bộ nhớ.'],
        5:['Mỗi hàng và mỗi cột được mô tả bằng tổng của nó. Với mỗi tổng hàng, cần biết có bao nhiêu cột mang cùng tổng.','Tính mọi tổng hàng rồi so với từng tổng cột bằng hai vòng lặp.','O(N^2)','Tính tổng các hàng/cột đồng thời lúc đọc ma trận; đếm tần suất tổng cột bằng map, rồi cộng số khớp cho từng hàng.','O(N^2) thời gian đọc ma trận, O(N) bộ nhớ.'],
        6:['Mỗi ô bị phủ nếu nó cách ít nhất một trạm không quá 1 hàng và 1 cột. Mảng đánh dấu giúp không đếm trùng vùng giao nhau.','Với mỗi trạm, quét mọi ô của lưới để kiểm tra khoảng cách.','O(KMN)','Đánh dấu tối đa vùng 3×3 quanh từng trạm; cuối cùng cộng các ô được đánh dấu.','O(9K+MN) thời gian, O(MN) bộ nhớ.'],
        7:['Sắp xếp hai dãy kích thước. Ghép người nhỏ nhất với căn phòng nhỏ nhất có thể vừa; nếu phòng quá lớn thì giữ người đó để thử phòng tiếp theo.','Thử mọi cặp người-phòng rồi chọn một ghép hợp lệ chưa dùng.','O(NM)','Dùng hai con trỏ trên hai dãy đã sắp xếp; khi ghép được thì tăng cả hai, nếu không thì tăng con trỏ phía nhỏ hơn.','O((N+M)log(N+M)) do sắp xếp, O(N+M) bộ nhớ.'],
        8:['Muốn tổng lớn nhất không vượt S, sau khi sắp xếp có thể dùng hai đầu: nếu tổng đang quá lớn thì bỏ phần tử lớn; nếu vừa thì thử tăng tổng bằng phần tử nhỏ hơn.','Thử mọi cặp phần tử.','O(N^2)','Sắp xếp, dùng hai con trỏ và cập nhật tổng tốt nhất không vượt giới hạn.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        9:['Hai dãy đã có thứ tự. Ở mỗi bước, phần tử nhỏ hơn trong hai đầu hiện tại chắc chắn là phần tử kế tiếp của dãy kết quả.','Nối hai dãy rồi sắp xếp lại toàn bộ.','O((N+M)log(N+M))','Dùng hai con trỏ để lấy phần tử nhỏ hơn, sau đó nối phần còn lại.','O(N+M) thời gian, O(N+M) bộ nhớ.'],
        10:['Đoạn hợp lệ không có phần tử lặp. Khi gặp một giá trị, vị trí trái phải nhảy qua lần xuất hiện cũ nếu lần đó còn trong cửa sổ.','Bắt đầu ở mọi vị trí và mở rộng từng đoạn, dùng set để phát hiện trùng.','O(N^2)','Lưu vị trí cuối mỗi giá trị bằng map; duy trì biên trái hợp lệ và cập nhật độ dài lớn nhất.','O(N) trung bình thời gian, O(N) bộ nhớ.'],
        11:['Mọi đoạn đều có độ dài K. Hai cửa sổ liên tiếp chỉ khác một phần tử bị bỏ và một phần tử mới đi vào.','Tính tổng lại từ đầu cho từng đoạn dài K.','O(NK)','Tính tổng cửa sổ đầu, rồi mỗi bước trừ phần tử rời và cộng phần tử mới; lưu tổng lớn nhất và vị trí.','O(N) thời gian, O(N) bộ nhớ.'],
        12:['Các phần tử dương làm tổng cửa sổ tăng khi mở rộng và giảm khi co lại; vì vậy hai con trỏ chỉ đi sang phải.','Thử mọi đoạn con và tính tổng của nó.','O(N^2)','Mở rộng phải đến khi tổng đạt S, rồi co trái liên tục để tìm đoạn ngắn nhất kết thúc tại vị trí đó.','O(N) thời gian, O(N) bộ nhớ.'],
        13:['Sau khi sắp xếp, các giá trị ≥ X nằm liên tiếp ở cuối dãy. lower_bound tìm vị trí đầu tiên không nhỏ hơn X.','Với mỗi truy vấn, duyệt toàn bộ dãy và đếm phần tử ≥ X.','O(NQ)','Sắp xếp một lần; mỗi truy vấn dùng tìm kiếm nhị phân rồi lấy N-vịTrí.','O(NlogN+QlogN) thời gian, O(N) bộ nhớ.'],
        14:['Nếu sức chứa C cố định, mô phỏng đóng hàng theo thứ tự cho biết cần bao nhiêu ngày. Khi C tăng, số ngày không thể tăng, nên có thể tìm nhị phân đáp án.','Thử từng mức tải từ phần tử lớn nhất đến tổng hàng và mô phỏng.','O(N·sum(a))','Nhị phân C trong [max(a),sum(a)]; kiểm tra tham lam số ngày bằng cách giữ hàng liên tiếp tối đa trong một ngày.','O(Nlog(sum(a))) thời gian, O(N) bộ nhớ.'],
        15:['Cưa ở độ cao H lấy được tổng max(0, a[i]-H) gỗ. H càng cao thì lượng gỗ càng giảm, tạo tính đơn điệu để tìm H lớn nhất còn đủ gỗ.','Thử mọi độ cao cưa và tính lượng gỗ.','O(N·max(a))','Nhị phân độ cao; mỗi lần quét dãy cộng lượng gỗ nhận được và điều chỉnh biên.','O(Nlog(max(a))) thời gian, O(N) bộ nhớ.'],
        16:['Vì dãy đã sắp xếp, các giá trị bằng X tạo thành một đoạn liên tục. Hiệu hai vị trí biên cho số lần xuất hiện.','Duyệt cả dãy và tăng đếm khi gặp X.','O(N)','Dùng lower_bound cho vị trí đầu tiên ≥X và upper_bound cho vị trí đầu tiên >X.','O(logN) thời gian, O(1) bộ nhớ.'],
        17:['Các phần tử thuộc [L,R] nằm từ lower_bound(L) đến trước upper_bound(R). Hiệu hai chỉ số là số lượng cần tìm.','Duyệt từng phần tử và kiểm tra L≤a[i]≤R.','O(N)','Dùng hai lần tìm kiếm nhị phân trên dãy đã sắp xếp.','O(logN) thời gian, O(1) bộ nhớ.'],
        18:['Với mỗi X, câu trả lời chính là phần tử ở vị trí đầu tiên có giá trị ≥X; nếu vị trí đó bằng N thì không tồn tại.','Với mỗi truy vấn, quét dãy từ đầu đến khi gặp giá trị phù hợp.','O(NQ)','Áp dụng lower_bound cho từng truy vấn, giữ thứ tự truy vấn để in kết quả.','O(QlogN) thời gian sau khi có dãy sắp xếp, O(N) bộ nhớ.'],
        19:['Ở thời điểm T, máy i làm được floor(T/a[i]) sản phẩm. Tổng sản phẩm tăng theo T nên kiểm tra “đủ K chưa” có tính đơn điệu.','Tăng T từng giây và cộng số sản phẩm đến khi đạt K.','O(KN)','Nhị phân thời gian; mỗi lần kiểm tra cộng T/a[i], dừng sớm khi đủ K để tránh tổng lớn không cần thiết.','O(Nlog(min(a)·K)) thời gian, O(N) bộ nhớ.'],
        20:['Với khoảng cách tối thiểu D, chọn vị trí đầu tiên rồi lần lượt chọn vị trí sớm nhất cách vị trí vừa chọn ít nhất D. Chọn sớm nhất để dành nhiều chỗ cho phần còn lại.','Thử mọi cách chọn K vị trí và đo khoảng cách nhỏ nhất.','Tổ hợp','Sắp xếp tọa độ; nhị phân D; kiểm tra tham lam xem chọn được ít nhất K vị trí không.','O(NlogN+Nlog(range)) thời gian, O(N) bộ nhớ.'],
        21:['Tổng floor(X/i) không giảm khi X tăng. Ta tìm X nhỏ nhất đạt ngưỡng K bằng tìm kiếm nhị phân trên đáp án.','Tính tổng lần lượt cho X=1,2,3,… cho đến khi đủ K.','O(KN)','Viết hàm check(X), cộng floor(X/i) và dừng sớm khi tổng đạt K; nhị phân X.','O(NlogK) thời gian, O(1) bộ nhớ.'],
        22:['Nếu giới hạn tổng mỗi đoạn là S, tham lam thêm phần tử vào đoạn hiện tại đến khi vượt S rồi mở đoạn mới. S hợp lệ khi số đoạn cần không quá K.','Thử mọi cách đặt K-1 vạch chia.','O(2^N)','Nhị phân S trong [max(a),sum(a)]; dùng phép kiểm tra tham lam trên dãy dương.','O(Nlog(sum(a))) thời gian, O(N) bộ nhớ.'],
        23:['Đây cũng là bài chia dãy dương thành K đoạn liên tiếp, chỉ đổi cách diễn đạt thành chia sách cho học sinh.','Thử mọi vị trí chia và tính số trang lớn nhất.','O(2^N)','Nhị phân số trang tối đa; kiểm tra số nhóm tối thiểu tạo được bằng cách tham lam.','O(Nlog(sum(a))) thời gian, O(N) bộ nhớ.'],
        24:['Với bán kính R, từ ngôi nhà chưa phủ đầu tiên đặt trạm ở vị trí xa nhất trong tầm R; trạm đó phủ tiếp tối đa R về bên phải.','Thử mọi lựa chọn vị trí đặt trạm.','Tổ hợp','Sắp xếp tọa độ, nhị phân R và đếm số trạm cần bằng chiến lược tham lam phủ từng đoạn.','O(NlogN+Nlog(range)) thời gian, O(N) bộ nhớ.'],
        25:['Do a[i] dương, nếu một đoạn đã đạt S thì bỏ dần đầu trái sẽ làm đoạn ngắn hơn mà tổng giảm. Đây là tính chất giúp cửa sổ trượt hoạt động.','Tính tổng tất cả đoạn con rồi lấy đoạn ngắn nhất đủ S.','O(N^2)','Tăng đầu phải, rồi khi tổng ≥S cập nhật độ dài và co đầu trái hết mức có thể.','O(N) thời gian, O(N) bộ nhớ.'],
        26:['Cửa sổ có đúng K trạm. Một cửa sổ bị loại nếu có giá trị âm; tổng và số trạm hỏng được cập nhật khi cửa sổ trượt.','Tính tổng và kiểm tra hỏng cho từng cửa sổ từ đầu.','O(NK)','Thêm phần tử mới, bỏ phần tử rời; khi độ dài K và số âm bằng 0 thì xét tổng.','O(N) thời gian, O(N) bộ nhớ.'],
        27:['Vòng tròn được biến thành chuỗi S+S. Chỉ xét đoạn dài tối đa M và điểm bắt đầu trong N vị trí gốc; cửa sổ giữ các màu khác nhau.','Thử mọi điểm bắt đầu và mọi độ dài tới M.','O(NM)','Trượt cửa sổ trên chuỗi nhân đôi; đếm tần suất màu và co trái khi vượt M hoặc có màu lặp.','O(N) thời gian, O(N) bộ nhớ.'],
        28:['Vì mọi lưu lượng dương, khi tổng vượt X chỉ cần co đầu trái; sau đó mọi đoạn kết thúc ở vị trí phải với đầu nằm trong cửa sổ đều hợp lệ.','Thử mọi đoạn liên tiếp và tính tổng.','O(N^2)','Dùng hai con trỏ, giữ tổng ≤X và cập nhật độ dài lớn nhất.','O(N) thời gian, O(N) bộ nhớ.'],
        29:['Đoạn hợp lệ có tính chất: mọi ký tự xuất hiện trong đoạn phải có tần suất ít nhất K. Bảng đếm giúp biết ký tự nào chưa đạt K.','Thử mọi đoạn rồi đếm từng chữ cái.','O(N^2·26)','Cố định số loại ký tự được phép có mặt từ 1 đến 26; trượt cửa sổ, giữ số loại và số loại đang có tần suất dưới K.','O(26N) thời gian, O(26) bộ nhớ.'],
        30:['Với số dương, đếm đoạn có tổng ≤T bằng cửa sổ trượt: tại mỗi đầu phải có (phải-trái+1) đoạn hợp lệ. Số đoạn có tổng trong [U,V] bằng atMost(V)-atMost(U-1).','Xét mọi đoạn, tính tổng và kiểm tra thuộc [U,V].','O(N^2)','Tính hai số lượng atMost bằng hai lần trượt cửa sổ rồi lấy hiệu.','O(N) thời gian, O(N) bộ nhớ.'],
        31:['Hai chuỗi là hoán vị của nhau khi tần suất từng chữ cái giống hệt. Mỗi cửa sổ cần kiểm tra có độ dài bằng T.','So sánh từng cửa sổ với T bằng cách sắp xếp hoặc đếm lại ký tự.','O(NM)','Đếm 26 chữ trong mẫu và cửa sổ đầu; mỗi bước chuyển cửa sổ chỉ trừ một chữ và cộng một chữ.','O(N+M) thời gian, O(26) bộ nhớ.'],
        32:['Một cửa sổ hợp lệ khi max-min≤D. Hai deque đơn điệu giữ chỉ số cực đại và cực tiểu hiện thời, nên truy cập hai đầu nhanh.','Với mỗi đoạn, quét để tìm min và max.','O(N^2)','Dùng deque giảm dần cho max, tăng dần cho min; co trái khi độ chênh vượt D.','O(N) thời gian, O(N) bộ nhớ.'],
        33:['Nhân đôi chuỗi để đi qua điểm nối vòng tròn. Giới hạn độ dài cửa sổ không quá N, đồng thời giới hạn số loại ký tự không vượt K.','Thử tất cả đoạn bắt đầu ở mỗi vị trí vòng tròn.','O(N^2)','Trượt cửa sổ trên S+S, đếm loại ký tự; co khi có quá K loại hoặc dài hơn N.','O(N) thời gian, O(N) bộ nhớ.'],
        34:['Đếm đoạn có đúng K số chia hết cho M bằng số đoạn có tối đa K trừ số đoạn có tối đa K-1.','Với từng đoạn, đếm trực tiếp số phần tử chia hết cho M.','O(N^2)','Viết hàm atMost(K) dùng cửa sổ trượt; kết quả là hiệu hai lần gọi.','O(N) thời gian, O(N) bộ nhớ.'],
        35:['Số đoạn có đúng K giá trị phân biệt bằng số đoạn có nhiều nhất K loại trừ số đoạn có nhiều nhất K-1 loại. Map lưu tần suất trong cửa sổ.','Liệt kê mọi đoạn và tạo set để đếm loại khác nhau.','O(N^2)','Dùng map và hai con trỏ tính atMost(K); lấy hiệu atMost(K)-atMost(K-1).','O(N) trung bình thời gian, O(N) bộ nhớ.'],
        36:['Với một màu mục tiêu, cửa sổ hợp lệ nếu số ký tự khác màu đó không vượt K. Thử lần lượt các màu có thể là R, G, B.','Thử mọi đoạn và đếm ký tự cần đổi.','O(N^2)','Với mỗi màu mục tiêu, trượt cửa sổ, đếm ký tự khác màu và co khi vượt K.','O(3N) thời gian; mã dưới tổng quát hóa chữ cái thành O(26N).'],
        37:['Độ dài cửa sổ cố định W nên mỗi bước chỉ thay một giá trị. Cần duy trì đồng thời tổng và số chẵn.','Tính lại tổng và đếm số chẵn cho từng cửa sổ.','O(NW)','Cập nhật tổng/số chẵn khi thêm phần tử mới và bỏ phần tử cũ; kiểm tra hai điều kiện.','O(N) thời gian, O(N) bộ nhớ.'],
        38:['Với mỗi đầu phải, co đầu trái đến khi cửa sổ có tối đa K số chẵn. Mọi đoạn kết thúc tại phải và bắt đầu từ trái trở đi đều hợp lệ.','Xét mọi đoạn và đếm số chẵn.','O(N^2)','Giữ số chẵn trong cửa sổ và cộng phai-trai+1 vào đáp án.','O(N) thời gian, O(N) bộ nhớ.'],
        39:['Vì được chọn vòng quanh bàn, nhân đôi dãy để biểu diễn đoạn qua điểm nối. Chỉ cho phép độ dài ≤N; trượt cửa sổ tìm tổng ≥S ngắn nhất.','Thử mọi điểm bắt đầu vòng tròn và tăng độ dài từng bước.','O(N^2)','Dùng tổng toàn vòng để tách số vòng đầy đủ; trên phần dư, trượt cửa sổ trong tối đa 2N phần tử.','O(N) thời gian, O(N) bộ nhớ.'],
        40:['Nếu đoạn bắt đầu bằng ký tự c, số ký tự khác c trong đoạn phải ≤K. Thử từng c trong bảng chữ cái và giữ cửa sổ dài nhất.','Thử mọi đoạn, so từng ký tự với ký tự đầu.','O(26N^2)','Với từng ký tự mục tiêu, dùng cửa sổ trượt đếm ký tự khác mục tiêu.','O(26N) thời gian, O(1) bộ nhớ ngoài chuỗi.'],
        41:['Quy tắc Johnson chia việc thành nhóm a≤b và a>b. Nhóm đầu sắp theo a tăng; nhóm sau theo b giảm để giảm thời gian máy B chờ.','Thử mọi hoán vị công việc và mô phỏng hai máy.','O(N!)','Sắp xếp hai nhóm bằng hai comparator; ghép lịch rồi mô phỏng thời điểm kết thúc ở từng máy.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        42:['Điều kiện đề bài cho phép rút bài ba máy về hai đại lượng A=a+b và B=b+c, rồi áp dụng Johnson. Sau khi có thứ tự, mô phỏng đúng ba máy.','Thử mọi thứ tự sản phẩm và mô phỏng ba máy.','O(N!)','Tạo khóa A,B, chia/sắp hai nhóm như Johnson; sau đó cập nhật thời điểm xong của A, B, C theo thứ tự đó.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        43:['Hai công đoạn nối tiếp là mô hình Johnson: việc nhanh ở công đoạn đầu nên làm sớm; việc nhanh ở công đoạn sau nên để về cuối.','Thử mọi thứ tự rồi mô phỏng.','O(N!)','Chia thành nhóm theo a≤b, sắp nhóm đầu theo a tăng và nhóm sau theo b giảm.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        44:['Sắp việc theo hạn chót. Nếu tổng thời gian các việc đã chọn vượt hạn hiện tại thì bỏ việc dài nhất; việc ngắn hơn luôn giúp lịch dễ thỏa hơn.','Thử mọi tập con các công việc rồi kiểm tra lịch.','O(2^N)','Duyệt theo deadline, dùng max-heap thời lượng; khi quá hạn thì bỏ phần tử lớn nhất.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        45:['Việc tăng năng lượng làm trước, ưu tiên yêu cầu năng lượng nhỏ. Việc tiêu hao năng lượng xếp theo mức cần trừ hao hụt để giữ khả năng thực hiện các việc sau.','Thử mọi hoán vị nhiệm vụ để tìm lịch khả thi.','O(N!)','Tách nhiệm vụ tăng/không giảm và nhiệm vụ tiêu hao; sắp từng nhóm theo tiêu chí tham lam, rồi mô phỏng năng lượng.','O(NlogN) thời gian, O(N) bộ nhớ.','Dùng đúng quy tắc sắp xếp đã nêu trong đề của bộ này; nếu mô hình đầu vào thay đổi thì tiêu chí ưu tiên cũng cần được chứng minh lại.'],
        46:['Nối các đoạn ngắn nhất trước giúp giảm tổng chi phí vì đoạn được nối sớm còn bị cộng vào nhiều lần sau. K-ary heap chọn K đoạn nhỏ nhất mỗi lượt.','Thử mọi cách chọn nhóm dây để nối.','Tổ hợp','Dùng min-heap; bổ sung các số 0 cần thiết để số nút phù hợp cây K-ary; mỗi lượt lấy K nhỏ nhất, cộng tổng vào chi phí rồi đưa tổng lại heap.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        47:['Để phủ liên tục, tại điểm đã phủ x chỉ xét các đoạn bắt đầu không muộn hơn x; chọn đoạn vươn xa nhất. Đó là lựa chọn có lợi nhất cho phần còn lại.','Thử mọi tập hợp đoạn và chọn tập nhỏ nhất phủ [L,R].','O(2^N)','Sắp xếp theo đầu trái; mỗi lượt quét các đoạn có l≤đãPhủ, chọn r lớn nhất, lặp đến R hoặc phát hiện khe hở.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        48:['Mỗi việc chiếm một khung giờ và có deadline. Sắp theo hạn; ở mỗi bước giữ các lợi nhuận cao nhất trong số việc có thể xếp trước hạn hiện tại.','Thử mọi cách gán việc vào các khung giờ.','O(N!)','Duyệt deadline tăng, đẩy lợi nhuận vào min-heap; nếu số việc đang chọn vượt deadline thì bỏ lợi nhuận nhỏ nhất.','O(NlogN) thời gian, O(N) bộ nhớ.','Cách này không cần DSU; áp dụng cho bài mà mỗi việc có thời lượng đúng một đơn vị.'],
        49:['Sắp khối lượng. Nếu người nhẹ nhất ghép được với người nặng nhất, ghép cặp đó; nếu không, người nặng nhất phải đi một mình.','Thử mọi cách chia người thành nhóm một hoặc hai người.','O(N!)','Dùng hai con trỏ ở hai đầu dãy đã sắp xếp; mỗi lượt dùng một thuyền và ghép được thì tăng trái.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        50:['Mỗi vị trí tạo khoảng lớn nhất mà giá trị tại đó nhỏ hơn các phần tử xung quanh theo quy tắc bài. Stack đơn điệu tìm biên trái/phải; sau đó bài toán trở thành phủ dãy bằng ít khoảng nhất.','Tìm khoảng của từng vị trí bằng cách mở rộng từng bước rồi thử các tập khoảng.','O(N^2) đến O(2^N)','Dùng stack tìm biên nơi gặp giá trị nhỏ hơn; sắp các khoảng theo trái tăng/phải giảm; tham lam phủ vị trí chưa được phủ xa nhất.','O(NlogN) thời gian, O(N) bộ nhớ.','Nếu đề yêu cầu xử lý riêng các giá trị bằng nhau, quy tắc biên phải được điều chỉnh đúng theo quy ước của đề.'],
        51:['Hai cuộc họp tương thích khi cuộc trước kết thúc không muộn hơn lúc cuộc sau bắt đầu. Chọn cuộc kết thúc sớm nhất để còn nhiều thời gian cho các cuộc tiếp theo.','Thử mọi tập cuộc họp rồi loại các cặp giao nhau.','O(2^N)','Sắp theo thời điểm kết thúc tăng; duyệt một lần, nhận cuộc họp nếu bắt đầu ≥ thời điểm kết thúc đã chọn gần nhất.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        52:['Bài toán giống chọn nhiều việc đúng hạn: deadline tăng dần, heap giữ thời lượng các việc đã chọn; nếu quá hạn thì bỏ việc dài nhất.','Thử mọi tập việc và mô phỏng thứ tự.','O(2^N)','Sắp theo hạn, cập nhật tổng thời gian và max-heap; mỗi lần trễ hạn loại một việc dài nhất.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        53:['Sắp kiện hàng tăng dần. Ghép kiện nhẹ nhất với kiện nặng nhất nếu tổng không vượt tải; nếu không thì kiện nặng nhất phải đi riêng.','Thử mọi cách ghép cặp kiện.','O(N!)','Dùng hai con trỏ hai đầu và đếm một chuyến mỗi lượt.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        54:['Thời gian của một người bị chờ bởi tất cả người đứng trước. Đặt thời lượng ngắn trước làm tổng đóng góp chờ nhỏ nhất.','Thử mọi thứ tự phục vụ và cộng thời gian chờ.','O(N!)','Sắp thời lượng tăng dần; cộng tổng thời gian đã chờ vào ans trước khi thêm thời lượng hiện tại.','O(NlogN) thời gian, O(N) bộ nhớ.'],
        55:['Mỗi lần xe đi tiếp, chọn trạm xa nhất còn trong tầm L. Chọn trạm gần hơn không giúp giảm số lần dừng.','Thử các tổ hợp trạm dừng.','O(2^N)','Duyệt các trạm theo thứ tự, mỗi bước đi đến trạm xa nhất trong tầm; nếu không tiến được thì in -1.','O(N) thời gian, O(N) bộ nhớ.'],
        56:['Sắp nhu cầu và kích cỡ bánh tăng dần. Chiếc bánh nhỏ nhất đủ dùng được giao cho bạn có nhu cầu nhỏ nhất chưa thỏa.','Thử mọi cách ghép trẻ với bánh.','O(N!M!)','Hai con trỏ: nếu bánh hiện tại đủ lớn thì ghép và tăng cả hai; nếu nhỏ thì bỏ bánh đó.','O((N+M)log(N+M)) thời gian, O(N+M) bộ nhớ.'],
        57:['Muốn mua được nhiều món, trước tiên mua món rẻ nhất. Nếu món kế tiếp đã vượt ngân sách thì mọi món sau còn đắt hơn và cũng không mua được.','Thử mọi tập món để tìm tập lớn nhất không vượt ngân sách.','O(2^N)','Sắp giá tăng dần rồi cộng từ đầu đến khi món tiếp theo làm tổng vượt ngân sách.','O(NlogN) thời gian, O(N) bộ nhớ.']
    };

    const groupSteps = {
        'Cửa sổ trượt': ['Giữ hai đầu của một đoạn liên tiếp và các biến tóm tắt thông tin đoạn.','Mở rộng đầu phải để thêm phần tử mới; khi điều kiện sai, dịch đầu trái đến khi hợp lệ.','Mỗi phần tử được thêm/bỏ tối đa một lần nên tổng số bước tuyến tính.'],
        'Tìm kiếm nhị phân': ['Xác định đại lượng đáp án và hai đầu miền tìm kiếm.','Viết check(x) trả lời liệu x có đủ tốt hay chưa; chứng minh tính đơn điệu.','Mỗi lượt xét trung điểm, giữ nửa miền còn có thể chứa đáp án.'],
        'Tham lam': ['Sắp xếp theo tiêu chí quyết định thứ tự lựa chọn.','Chọn phương án tốt nhất tại bước hiện tại và loại các lựa chọn không còn cần thiết.','Chứng minh lựa chọn này không làm mất một đáp án tối ưu; sau đó mô phỏng/cập nhật kết quả.'],
        'Mảng': ['Đọc dữ liệu vào vector để giữ các phần tử cần truy cập.','Duyệt mỗi phần tử một lần và chỉ lưu các thông tin cần cho câu trả lời.','Cập nhật ans khi tìm được phương án tốt hơn.'],
        'Map': ['Dùng map/unordered_map để lưu số lần hoặc vị trí gần nhất của mỗi giá trị.','Khi đọc phần tử, tra thông tin cũ rồi cập nhật mục tương ứng.','Chỉ duyệt hoặc truy vấn các giá trị cần thiết, không quét lại toàn bộ dãy.'],
        'Deque': ['Lưu chỉ số ứng viên cực đại/cực tiểu theo thứ tự đơn điệu trong deque.','Loại ứng viên đã hết hạn ở đầu và ứng viên kém hơn ở cuối.','Co cửa sổ đến khi hợp lệ; giá trị đầu deque cho cực trị hiện tại.'],
        'Sắp xếp': ['Biểu diễn từng đối tượng bằng struct để tên trường dễ đọc.','Viết cmp thể hiện chính xác tiêu chí ưu tiên rồi sắp xếp vector.','Duyệt theo thứ tự đã chọn và dùng tham lam/hai con trỏ để tạo đáp án.']
    };

    const complexities = {
        1:'O(N)',2:'O(N)',3:'O(N) trung bình',4:'O(MN)',5:'O(N²)',6:'O(MN+K)',7:'O((N+M)log(N+M))',8:'O(NlogN)',9:'O(N+M)',10:'O(N) trung bình',11:'O(N)',12:'O(N)',13:'O(NlogN+QlogN)',14:'O(Nlog(sum(a)))',15:'O(Nlog(max(a)))',
        16:'O(logN)',17:'O(logN)',18:'O(QlogN)',19:'O(Nlog(min(a)K))',20:'O(NlogN+Nlog(range))',21:'O(NlogK)',22:'O(Nlog(sum(a)))',23:'O(Nlog(sum(a)))',24:'O(NlogN+Nlog(range))',25:'O(N)',
        26:'O(N)',27:'O(N)',28:'O(N)',29:'O(26N)',30:'O(N)',31:'O(N+M)',32:'O(N)',33:'O(N)',34:'O(N)',35:'O(N) trung bình',36:'O(26N)',37:'O(N)',38:'O(N)',39:'O(N)',40:'O(26N)',41:'O(NlogN)',42:'O(NlogN)',43:'O(NlogN)',44:'O(NlogN)',45:'O(NlogN)',46:'O(NlogN)',47:'O(NlogN)',48:'O(NlogN)',49:'O(NlogN)',50:'O(NlogN)',51:'O(NlogN)',52:'O(NlogN)',53:'O(NlogN)',54:'O(NlogN)',55:'O(N)',56:'O((N+M)log(N+M))',57:'O(NlogN)'
    };
    const exampleWalkthroughs = {
        16:'Ở mẫu 5 2 / 1 2 2 2 9, X=2 xuất hiện ba lần trong dãy nên in 3.',
        17:'Ở mẫu 5 2 4 / 1 2 2 4 8, các giá trị nằm trong [2,4] là 2, 2 và 4 nên kết quả là 3.',
        18:'Với từng truy vấn, tìm vị trí đầu tiên có giá trị không nhỏ hơn X. Ví dụ X=7 trả 8; X=21 không có phần tử phù hợp nên trả -1.',
        19:'Ở T=10, ba máy lần lượt hoàn thành 10/2=5, 10/3=3 và 10/5=2 sản phẩm; tổng vừa đủ 10. T=9 chưa đủ nên đáp án là 10.',
        20:'Sắp tọa độ thành 1,2,4,8,9. Có thể chọn 1,4,8, khoảng cách nhỏ nhất là 3; không thể đạt khoảng cách 4 với ba vị trí.',
        21:'Với N=3, X=5 cho 5+2+1=8 (<10), còn X=6 cho 6+3+2=11 (≥10), nên X nhỏ nhất là 6.',
        22:'Một cách chia tối ưu là [10,20,30], [40], [50]. Tổng lớn nhất là 60; mọi giới hạn nhỏ hơn 60 đều không thể chia thành ba đoạn hợp lệ.',
        23:'Chia lần lượt [10,20,30] cho học sinh 1, [40] cho học sinh 2, [50] cho học sinh 3. Số trang lớn nhất là 60.',
        24:'Đặt trạm tại nhà tọa độ 2 và 9 với R=1: trạm thứ nhất phủ nhà 1,2; trạm thứ hai phủ 8,9,10. R=0 cần nhiều hơn hai trạm.',
        25:'Đoạn [5,6] có tổng 11 và độ dài 2. Mỗi phần tử riêng lẻ đều nhỏ hơn 11 nên không có đoạn độ dài 1 thỏa mãn.'
    };

    for (let id=1; id<=57; id++) {
        const [analysis, naive, naiveComplexity, steps, complexity, note=''] = detail[id];
        put(id, common(`<p>${analysis}</p>`, `<p>${naive}</p>`, naiveComplexity,
            [steps], complexity || complexities[id], cpp[id], note));
        solutions[`prob_${String(id).padStart(2, '0')}`].exampleWalkthrough = exampleWalkthroughs[id] || '';
        solutions[`prob_${id}`].exampleWalkthrough = exampleWalkthroughs[id] || '';
    }

    // Replace compact step strings with explicit algorithm phases and cost notes.
    for (let id=1; id<=57; id++) {
        const sol=solutions[`prob_${String(id).padStart(2,'0')}`];
        const topic = id>=41 ? 'Tham lam' : id>=26 && id<=40 ? 'Cửa sổ trượt' : id>=16 && id<=25 ? 'Tìm kiếm nhị phân' : 'Mảng';
        const phases = groupSteps[topic] || groupSteps.Mảng;
        sol.steps = phases.map((text,index)=>({
            text: escapeEditorialText(text),
            complexity: id<=15 ? ['O(N) chuẩn bị','O(1) mỗi phần tử','O(N) tổng'][index] : id>=41 ? ['O(NlogN)','O(N) duyệt','O(N) mô phỏng'][index] : ['O(N) khởi tạo','O(N) cập nhật','O(N) tổng'][index]
        }));
        // Keep the per-problem reasoning explicit above, and show a familiar
        // overview before the reusable phases for the algorithm family.
        sol.steps.unshift({ text: escapeEditorialText(detail[id][3]), complexity: complexities[id] });
    }
    window.OJ_SOLUTIONS = solutions;

    function escapeEditorialText(text) {
        return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    }
})();

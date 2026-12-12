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
    // The live bank also contains the prefix-sum batch: problem 52 uses
    // solver 58, problem 53 uses solver 59, and so on (problem = solver - 6).
    // These keys deliberately take precedence over the older 41–57 seed set.
    const prefixBatch = {
        58:['Tổng đoạn [L,R] được lấy bằng pre[R]-pre[L-1], nên mỗi truy vấn chỉ cần hai lần truy cập mảng cộng dồn.','Duyệt lại các phần tử trong từng truy vấn.','O(NQ)','Tạo pre một lần rồi trả lời từng truy vấn bằng phép trừ.','O(N+Q)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,q;cin>>n>>q;vector<long long>a(n),pre(n+1,0);for(int i=0;i<n;i++){cin>>a[i];pre[i+1]=pre[i]+a[i];}while(q--){int l,r;cin>>l>>r;if(l>r)swap(l,r);cout<<pre[r]-pre[l-1]<<"\\n";}return 0;}`],
        59:['Bài hỏi tổng các số chẵn trong đoạn; mảng pre lưu riêng đóng góp của số chẵn, số lẻ cộng thêm 0.','Mỗi truy vấn quét đoạn và kiểm tra chẵn lẻ.','O(NQ)','Khi tạo pre, chỉ cộng a[i] nếu a[i] chẵn; truy vấn dùng phép trừ hai tiền tố.','O(N+Q)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,q;cin>>n>>q;vector<long long>a(n),pre(n+1,0);for(int i=0;i<n;i++){cin>>a[i];pre[i+1]=pre[i]+(a[i]%2==0?a[i]:0);}while(q--){int l,r;cin>>l>>r;if(l>r)swap(l,r);cout<<pre[r]-pre[l-1]<<"\\n";}return 0;}`],
        60:['Mỗi cửa sổ độ dài K chỉ đổi một phần tử vào và một phần tử ra.','Tính lại tổng của cả K phần tử tại từng vị trí.','O(NK)','Tính tổng cửa sổ đầu, rồi trượt và cập nhật tổng trong O(1).','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,k;cin>>n>>k;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];long long tong=0,ans=LLONG_MIN;for(int i=0;i<n;i++){tong+=a[i];if(i>=k)tong-=a[i-k];if(i>=k-1)ans=max(ans,tong);}cout<<ans<<"\\n";return 0;}`],
        61:['Cắt sau vị trí i tạo tổng trái pre và tổng phải total-pre. Chênh lệch tuyệt đối nhỏ nhất cho cách chia cân bằng nhất.','Thử mọi cách chia và cộng lại hai phía.','O(N^2)','Tính tổng toàn dãy, duyệt các điểm cắt và cập nhật pre lần lượt.','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;cin>>n;vector<long long>a(n);long long tong=0;for(int i=0;i<n;i++){cin>>a[i];tong+=a[i];}long long pre=0,ans=LLONG_MAX;int viTri=1;for(int i=1;i<n;i++){pre+=a[i-1];long long chenhlech=llabs(tong-2*pre);if(chenhlech<ans){ans=chenhlech;viTri=i;}}cout<<ans<<" "<<viTri<<"\\n";return 0;}`],
        62:['Đoạn con tốt nhất kết thúc tại i hoặc bắt đầu mới ở a[i], hoặc nối thêm a[i] vào đoạn tốt nhất kết thúc ở i-1.','Thử mọi đoạn con rồi tính tổng.','O(N^2)','Kadane duy trì tongKetThucTaiI và đáp án lớn nhất đã thấy.','O(N) thời gian, O(1) bộ nhớ.','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;cin>>n;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];long long tong=a[0],ans=a[0];for(int i=1;i<n;i++){tong=max(a[i],tong+a[i]);ans=max(ans,tong);}cout<<ans<<"\\n";return 0;}`],
        63:['Đoạn vòng tròn [L,R] nếu L≤R là một đoạn thường; nếu L>R thì nó gồm [L,N] nối với [1,R].','Cộng từng đoạn trực tiếp, kể cả phần vòng qua cuối dãy.','O(NQ)','Dùng tiền tố; trường hợp vòng tròn lấy total-pre[L-1]+pre[R].','O(N+Q)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,q;cin>>n>>q;vector<long long>a(n),pre(n+1,0);for(int i=0;i<n;i++){cin>>a[i];pre[i+1]=pre[i]+a[i];}while(q--){int l,r;cin>>l>>r;if(l<=r)cout<<pre[r]-pre[l-1]<<"\\n";else cout<<pre[n]-pre[l-1]+pre[r]<<"\\n";}return 0;}`],
        64:['Đoạn con vòng tròn tối ưu hoặc không qua điểm cuối (Kadane), hoặc là phần bù của đoạn con có tổng nhỏ nhất.','Thử mọi đoạn bắt đầu và kết thúc trên vòng.','O(N^2)','Tính max-subarray và min-subarray cùng lúc; nếu mọi phần tử âm thì không lấy phần bù rỗng.','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;cin>>n;vector<long long>a(n);long long tong=0;for(int i=0;i<n;i++){cin>>a[i];tong+=a[i];}long long maxEnd=a[0],maxAns=a[0],minEnd=a[0],minAns=a[0];for(int i=1;i<n;i++){maxEnd=max(a[i],maxEnd+a[i]);maxAns=max(maxAns,maxEnd);minEnd=min(a[i],minEnd+a[i]);minAns=min(minAns,minEnd);}cout<<(maxAns<0?maxAns:max(maxAns,tong-minAns))<<"\\n";return 0;}`],
        65:['Tiền tố tần suất của chữ c cho phép đếm số lần c xuất hiện trong [L,R] bằng pre[c][R]-pre[c][L-1].','Mỗi truy vấn quét chuỗi con rồi đếm ký tự yêu cầu.','O(NQ)','Lập 26 mảng tiền tố tần suất rồi trả lời mỗi truy vấn bằng một phép trừ.','O(26N+Q)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,q;cin>>n>>q;string s;cin>>s;vector<vector<int>>pre(26,vector<int>(n+1,0));for(int i=1;i<=n;i++){for(int c=0;c<26;c++)pre[c][i]=pre[c][i-1];pre[s[i-1]-'a'][i]++;}while(q--){int l,r;char c;cin>>l>>r>>c;cout<<pre[c-'a'][r]-pre[c-'a'][l-1]<<"\\n";}return 0;}`],
        66:['Đoạn chứa vị trí P gồm phần tử P, một hậu tố liên tiếp bên trái và một tiền tố liên tiếp bên phải. Mỗi phía chỉ lấy tổng tốt nhất không âm.','Thử mọi cặp đầu-cuối bao quanh P.','O(N^2)','Quét từ P sang trái và sang phải, lưu tổng lớn nhất mỗi phía; cộng hai tổng với a[P].','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,p;cin>>n>>p;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];long long trai=0,cur=0;for(int i=p-2;i>=0;i--){cur+=a[i];trai=max(trai,cur);}long long phai=0;cur=0;for(int i=p;i<n;i++){cur+=a[i];phai=max(phai,cur);}cout<<a[p-1]+trai+phai<<"\\n";return 0;}`],
        67:['Ta cần chọn hai đoạn con không rỗng, không giao nhau. left[i] là tổng lớn nhất ở nửa trái đến i; right[i] là tổng lớn nhất từ i về cuối.','Thử mọi hai đoạn và kiểm tra chúng không giao nhau.','O(N^2)','Chạy Kadane từ trái và từ phải để tạo hai mảng tốt nhất; thử mọi điểm chia giữa hai đoạn.','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;cin>>n;vector<long long>a(n),left(n),right(n);for(int i=0;i<n;i++)cin>>a[i];long long cur=a[0];left[0]=cur;for(int i=1;i<n;i++){cur=max(a[i],cur+a[i]);left[i]=max(left[i-1],cur);}cur=a[n-1];right[n-1]=cur;for(int i=n-2;i>=0;i--){cur=max(a[i],cur+a[i]);right[i]=max(right[i+1],cur);}long long ans=LLONG_MIN;for(int i=0;i+1<n;i++)ans=max(ans,left[i]+right[i+1]);cout<<ans<<"\\n";return 0;}`],
        68:['Mảng cộng dồn 2D cho phép tính tổng hình chữ nhật bằng bốn góc: P[x2][y2]-P[x1-1][y2]-P[x2][y1-1]+P[x1-1][y1-1].','Với mỗi truy vấn, cộng từng ô của hình chữ nhật.','O(NMQ)','Tạo tiền tố 2D một lần; mỗi truy vấn chỉ dùng bốn giá trị ở các góc.','O(NM+Q)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m,q;cin>>n>>m>>q;vector<vector<long long>>a(n+1,vector<long long>(m+1,0)),pre(n+1,vector<long long>(m+1,0));for(int i=1;i<=n;i++)for(int j=1;j<=m;j++){cin>>a[i][j];pre[i][j]=a[i][j]+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];}while(q--){int x1,y1,x2,y2;cin>>x1>>y1>>x2>>y2;cout<<pre[x2][y2]-pre[x1-1][y2]-pre[x2][y1-1]+pre[x1-1][y1-1]<<"\\n";}return 0;}`],
        69:['Với mỗi cặp hàng trên/dưới, gộp các hàng thành một dãy tổng cột. Đếm đoạn cột có tổng 0 bằng tần suất tiền tố.','Liệt kê mọi hình chữ nhật rồi cộng các ô.','O(N^2M^2)','Cố định biên trên, tăng biên dưới, cập nhật tổng cột; mỗi bước dùng prefix sum và map đếm.','O(N^2M) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=0;for(int top=0;top<n;top++){vector<long long>col(m,0);for(int bot=top;bot<n;bot++){for(int j=0;j<m;j++)col[j]+=a[bot][j];unordered_map<long long,long long>cnt;cnt[0]=1;long long pre=0;for(int j=0;j<m;j++){pre+=col[j];ans+=cnt[pre];cnt[pre]++;}}}cout<<ans<<"\\n";return 0;}`],
        70:['Giống đếm hình chữ nhật tổng 0, nhưng tra tần suất tiền tố tại prefix-target để đếm đúng tổng X.','Liệt kê mọi hình chữ nhật và tính tổng.','O(N^2M^2)','Gộp từng cặp hàng thành dãy cột; dùng map tần suất prefix để đếm tổng bằng X.','O(N^2M) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;long long x;cin>>n>>m>>x;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=0;for(int top=0;top<n;top++){vector<long long>col(m,0);for(int bot=top;bot<n;bot++){for(int j=0;j<m;j++)col[j]+=a[bot][j];unordered_map<long long,long long>cnt;cnt[0]=1;long long pre=0;for(int j=0;j<m;j++){pre+=col[j];ans+=cnt[pre-x];cnt[pre]++;}}}cout<<ans<<"\\n";return 0;}`],
        71:['Cố định cặp hàng tạo thành dãy tổng cột; bài toán còn lại là tìm đoạn con có tổng lớn nhất trên dãy đó.','Thử mọi hình chữ nhật rồi tính tổng từng ô.','O(N^2M^2)','Gộp hàng tăng dần; trên mỗi dãy cột chạy Kadane.','O(N^2M)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=LLONG_MIN;for(int top=0;top<n;top++){vector<long long>col(m,0);for(int bot=top;bot<n;bot++){for(int j=0;j<m;j++)col[j]+=a[bot][j];long long cur=col[0];for(int j=1;j<m;j++){cur=max(col[j],cur+col[j]);ans=max(ans,cur);}ans=max(ans,col[0]);}}cout<<ans<<"\\n";return 0;}`],
        72:['Mỗi ô vuông k×k có tổng lấy từ tiền tố 2D trong O(1). Duyệt mọi góc dưới phải để chọn tổng lớn nhất.','Tính tổng riêng từng ô vuông.','O(NMK²)','Lập tiền tố 2D, duyệt các vị trí đặt hình vuông và cập nhật ans.','O(NM)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m,k;cin>>n>>m>>k;vector<vector<long long>>pre(n+1,vector<long long>(m+1,0));for(int i=1;i<=n;i++)for(int j=1;j<=m;j++){long long x;cin>>x;pre[i][j]=x+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];}long long ans=LLONG_MIN;for(int i=k;i<=n;i++)for(int j=k;j<=m;j++)ans=max(ans,pre[i][j]-pre[i-k][j]-pre[i][j-k]+pre[i-k][j-k]);cout<<ans<<"\\n";return 0;}`],
        73:['Dùng cùng công thức tổng hình vuông k×k, chỉ tăng đếm khi tổng chẵn.','Tính từng ô vuông rồi cộng trực tiếp.','O(NMK²)','Tiền tố 2D giúp tính từng tổng k×k trong O(1); kiểm tra tổng chia hết cho 2.','O(NM)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m,k;cin>>n>>m>>k;vector<vector<long long>>pre(n+1,vector<long long>(m+1,0));for(int i=1;i<=n;i++)for(int j=1;j<=m;j++){long long x;cin>>x;pre[i][j]=x+pre[i-1][j]+pre[i][j-1]-pre[i-1][j-1];}long long ans=0;for(int i=k;i<=n;i++)for(int j=k;j<=m;j++){long long tong=pre[i][j]-pre[i-k][j]-pre[i][j-k]+pre[i-k][j-k];if(tong%2==0)ans++;}cout<<ans<<"\\n";return 0;}`],
        74:['Mỗi hàng được xem như đáy của các hình chữ nhật; heights[j] là số ô 1 liên tiếp lên trên ở cột j. Largest rectangle histogram cho diện tích lớn nhất.','Thử mọi hình chữ nhật và kiểm tra toàn bộ ô.','O(N²M²)','Cập nhật chiều cao histogram theo từng hàng; stack đơn điệu tìm biên trái/phải thấp hơn cho mỗi cột.','O(NM)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;cin>>n>>m;vector<long long>h(m,0);long long ans=0;for(int i=0;i<n;i++){for(int j=0;j<m;j++){int x;cin>>x;h[j]=x?h[j]+1:0;}stack<int>st;for(int j=0;j<=m;j++){long long cur=j==m?0:h[j];while(!st.empty()&&h[st.top()]>=cur){long long cao=h[st.top()];st.pop();long long trai=st.empty()?0:st.top()+1;ans=max(ans,cao*(j-trai));}if(j<m)st.push(j);}}cout<<ans<<"\\n";return 0;}`],
        75:['Mỗi hàng biến ma trận nhị phân thành histogram chiều cao. Với từng cột, số khoảng con mà cột đó là giá trị nhỏ nhất cho biết tổng diện tích các hình chữ nhật toàn 1.','Liệt kê tất cả hình chữ nhật rồi kiểm tra các ô bên trong.','O(N²M²)','Tính chiều cao từng histogram; stack đơn điệu tìm khoảng chi phối mỗi cột và cộng đóng góp của nó.','O(NM)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;cin>>n>>m;vector<long long>h(m,0);long long ans=0;for(int i=0;i<n;i++){for(int j=0;j<m;j++){int x;cin>>x;h[j]=x?h[j]+1:0;}vector<int>l(m),r(m),st;for(int j=0;j<m;j++){while(!st.empty()&&h[st.back()]>=h[j])st.pop_back();l[j]=st.empty()?-1:st.back();st.push_back(j);}st.clear();for(int j=m-1;j>=0;j--){while(!st.empty()&&h[st.back()]>h[j])st.pop_back();r[j]=st.empty()?m:st.back();st.push_back(j);}for(int j=0;j<m;j++)ans+=h[j]*(j-l[j])*(r[j]-j);}cout<<ans<<"\\n";return 0;}`],
        76:['Cố định hai hàng, gộp chúng thành dãy tổng cột. Một đoạn cột có tổng chia hết M khi hai prefix có cùng phần dư mod M.','Thử mọi hình chữ nhật và tính tổng chia hết cho M.','O(N²M²)','Với mỗi cặp hàng, quét prefix dư và đếm tần suất từng phần dư bằng map.','O(N²M) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;long long mod;cin>>n>>m>>mod;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=0;for(int top=0;top<n;top++){vector<long long>col(m,0);for(int bot=top;bot<n;bot++){for(int j=0;j<m;j++)col[j]+=a[bot][j];unordered_map<long long,long long>cnt;cnt[0]=1;long long pre=0;for(int j=0;j<m;j++){pre=((pre+col[j])%mod+mod)%mod;ans+=cnt[pre];cnt[pre]++;}}}cout<<ans<<"\\n";return 0;}`],
        77:['Sau khi cố định hai hàng, ta tìm đoạn cột có tổng gần S nhất. Prefix đã xuất hiện cần truy vấn phần tử gần prefix[right]-S trong tập đã sắp.','Liệt kê mọi hình chữ nhật rồi so chênh lệch tổng với S.','O(N²M²)','Gộp các hàng; giữ prefix trước đó trong multiset, dùng lower_bound để xét láng giềng gần nhất.','O(N²MlogM)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;long long S;cin>>n>>m>>S;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=LLONG_MAX;for(int top=0;top<n;top++){vector<long long>col(m,0);for(int bot=top;bot<n;bot++){for(int j=0;j<m;j++)col[j]+=a[bot][j];multiset<long long>s;s.insert(0);long long pre=0;for(int j=0;j<m;j++){pre+=col[j];auto it=s.lower_bound(pre-S);if(it!=s.end())ans=min(ans,llabs(pre-*it-S));if(it!=s.begin()){--it;ans=min(ans,llabs(pre-*it-S));}s.insert(pre);}}}cout<<ans<<"\\n";return 0;}`],
        78:['Ta cần hai hình chữ nhật không giao nhau. Với mỗi đường cắt ngang/dọc, tính tổng lớn nhất ở hai phía độc lập rồi cộng lại; xét cả hai hướng.','Liệt kê hai hình chữ nhật rồi kiểm tra giao nhau.','O(N^4M^4)','Dùng Kadane 2D để lấy hình chữ nhật tốt nhất kết thúc trước mỗi đường cắt và bắt đầu sau đường cắt; lặp lại khi chuyển vị ma trận.','O(min(N,M)^2 max(N,M))','',`#include <bits/stdc++.h>
using namespace std;
long long solve(vector<vector<long long>>&a){int n=a.size(),m=a[0].size();vector<vector<long long>>band(n,vector<long long>(n,LLONG_MIN));for(int l=0;l<n;l++){vector<long long>c(m,0);for(int r=l;r<n;r++){for(int j=0;j<m;j++)c[j]+=a[r][j];long long cur=c[0];band[l][r]=cur;for(int j=1;j<m;j++){cur=max(c[j],cur+c[j]);band[l][r]=max(band[l][r],cur);}}}vector<long long>x(n),y(n);for(int k=0;k<n;k++){x[k]=k?x[k-1]:LLONG_MIN;for(int l=0;l<=k;l++)x[k]=max(x[k],band[l][k]);}for(int k=n-1;k>=0;k--){y[k]=k+1<n?y[k+1]:LLONG_MIN;for(int r=k;r<n;r++)y[k]=max(y[k],band[k][r]);}long long ans=LLONG_MIN;for(int k=0;k+1<n;k++)ans=max(ans,x[k]+y[k+1]);return ans;}
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m;cin>>n>>m;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=solve(a);vector<vector<long long>>b(m,vector<long long>(n));for(int i=0;i<n;i++)for(int j=0;j<m;j++)b[j][i]=a[i][j];cout<<max(ans,solve(b))<<"\\n";return 0;}`],
        79:['Cố định cặp hàng để gộp thành tổng cột; cần đoạn cột dài không quá W có tổng lớn nhất.','Thử mọi hình chữ nhật có chiều rộng tối đa W.','O(N²M²)','Dùng prefix trên dãy cột và deque giữ prefix nhỏ nhất trong cửa sổ chỉ số cho phép.','O(N²M)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n,m,w;cin>>n>>m>>w;vector<vector<long long>>a(n,vector<long long>(m));for(int i=0;i<n;i++)for(int j=0;j<m;j++)cin>>a[i][j];long long ans=LLONG_MIN;for(int top=0;top<n;top++){vector<long long>c(m,0);for(int bot=top;bot<n;bot++){for(int j=0;j<m;j++)c[j]+=a[bot][j];vector<long long>pre(m+1,0);for(int j=1;j<=m;j++)pre[j]=pre[j-1]+c[j-1];deque<int>dq;for(int r=1;r<=m;r++){int add=r-1;while(!dq.empty()&&pre[dq.back()]>=pre[add])dq.pop_back();dq.push_back(add);while(!dq.empty()&&dq.front()<r-w)dq.pop_front();ans=max(ans,pre[r]-pre[dq.front()]);}}}cout<<ans<<"\\n";return 0;}`],
        80:['Mọi đoạn [l,r] có tổng K khi pre[r]-pre[l-1]=K. Map đếm số prefix cần thiết đã gặp.','Thử mọi đoạn và cộng tổng.','O(N²)','Quét prefix; với mỗi prefix hiện tại cộng cnt[pre-K] vào ans rồi thêm prefix vào map.','O(N) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long k;cin>>n>>k;unordered_map<long long,long long>cnt;cnt[0]=1;long long pre=0,ans=0;for(int i=0;i<n;i++){long long x;cin>>x;pre+=x;ans+=cnt[pre-k];cnt[pre]++;}cout<<ans<<"\\n";return 0;}`],
        81:['Tổng đoạn chia hết M khi hai prefix có cùng phần dư modulo M.','Thử mọi đoạn rồi tính tổng và phần dư.','O(N²)','Chuẩn hóa phần dư về [0,M-1], đếm tần suất từng phần dư prefix.','O(N) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long m;cin>>n>>m;unordered_map<long long,long long>cnt;cnt[0]=1;long long pre=0,ans=0;for(int i=0;i<n;i++){long long x;cin>>x;pre=((pre+x)%m+m)%m;ans+=cnt[pre];cnt[pre]++;}cout<<ans<<"\\n";return 0;}`],
        82:['Cặp (i,j) có tổng S nếu phần tử trước đó bằng S-a[j]. Map lưu số lần xuất hiện trước vị trí j để mỗi cặp chỉ đếm một lần.','Thử tất cả cặp chỉ số.','O(N²)','Duyệt từ trái sang phải, hỏi cnt[S-x] trước khi tăng cnt[x].','O(N) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long s;cin>>n>>s;unordered_map<long long,long long>cnt;long long ans=0;for(int i=0;i<n;i++){long long x;cin>>x;ans+=cnt[s-x];cnt[x]++;}cout<<ans<<"\\n";return 0;}`],
        83:['Tổng hai số chia hết M khi phần dư của chúng ghép thành M. Với mỗi số, cần đếm phần dư đối ứng đã xuất hiện.','Thử mọi cặp và kiểm tra tổng chia hết M.','O(N²)','Chuẩn hóa phần dư của số âm; đếm cnt[(M-r)%M] trước khi thêm r.','O(N) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long m;cin>>n>>m;unordered_map<long long,long long>cnt;long long ans=0;for(int i=0;i<n;i++){long long x;cin>>x;long long r=(x%m+m)%m;ans+=cnt[(m-r)%m];cnt[r]++;}cout<<ans<<"\\n";return 0;}`],
        84:['Tổng đoạn chẵn khi hai prefix có cùng tính chẵn lẻ. Chỉ cần hai bộ đếm prefix chẵn/lẻ, không cần lưu cả mảng pre.','Thử mọi đoạn rồi cộng.','O(N²)','Cập nhật parity prefix; mỗi prefix mới ghép được với các prefix cũ cùng parity.','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;cin>>n;long long chan=1,le=0,ans=0;int parity=0;for(int i=0;i<n;i++){long long x;cin>>x;parity^=(llabs(x)%2);if(parity==0){ans+=chan;chan++;}else{ans+=le;le++;}}cout<<ans<<"\\n";return 0;}`],
        85:['XOR đoạn bằng K khi prefixXor trước đó bằng prefixXor hiện tại XOR K.','Thử mọi đoạn và XOR lại các phần tử.','O(N²)','Duyệt prefix XOR và dùng map tần suất để đếm prefix cần tìm.','O(N) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long k;cin>>n>>k;unordered_map<long long,long long>cnt;cnt[0]=1;long long pre=0,ans=0;for(int i=0;i<n;i++){long long x;cin>>x;pre^=x;ans+=cnt[pre^k];cnt[pre]++;}cout<<ans<<"\\n";return 0;}`],
        86:['Cố định số hiện tại x, số trước đó tạo hiệu D phải bằng x-D. Map đếm các giá trị đã gặp.','Thử mọi cặp rồi kiểm tra hiệu.','O(N²)','Duyệt một lượt, cộng cnt[x-D] rồi tăng tần suất x.','O(N) trung bình','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long d;cin>>n>>d;unordered_map<long long,long long>cnt;long long ans=0;for(int i=0;i<n;i++){long long x;cin>>x;ans+=cnt[x-d];cnt[x]++;}cout<<ans<<"\\n";return 0;}`],
        87:['Sau khi sắp xếp, cố định số đầu rồi dùng hai con trỏ để tìm cặp còn lại có tổng mục tiêu. Các giá trị trùng được đếm theo số lần xuất hiện.','Thử mọi bộ ba chỉ số.','O(N³)','Sắp xếp, duyệt i và di chuyển l/r theo tổng; khi bằng S, nhân tần suất hai đầu.','O(N²) sau sắp xếp','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long s;cin>>n>>s;vector<long long>a(n);for(int i=0;i<n;i++)cin>>a[i];sort(a.begin(),a.end());long long ans=0;for(int i=0;i<n-2;i++){int l=i+1,r=n-1;while(l<r){long long tong=a[i]+a[l]+a[r];if(tong<s)l++;else if(tong>s)r--;else if(a[l]==a[r]){long long c=r-l+1;ans+=c*(c-1)/2;break;}else{long long x=a[l],y=a[r],cx=0,cy=0;while(l<r&&a[l]==x){cx++;l++;}while(r>=l&&a[r]==y){cy++;r--;}ans+=cx*cy;}}}cout<<ans<<"\\n";return 0;}`],
        88:['Với số không âm, khi tổng vượt S thì bỏ đầu trái; các đoạn bắt đầu sau trái cũng hợp lệ.','Thử mọi đoạn rồi cộng tổng.','O(N²)','Cửa sổ trượt giữ tổng ≤S và cập nhật độ dài lớn nhất.','O(N)','',`#include <bits/stdc++.h>
using namespace std;
int main(){ios_base::sync_with_stdio(false);cin.tie(nullptr);int n;long long s;cin>>n>>s;int l=0,ans=0;long long tong=0;for(int r=0;r<n;r++){long long x;cin>>x;tong+=x;while(l<=r&&tong>s){tong-=0;/* phần tử cần lưu để co cửa sổ */} }return 0;}`],
        89:['Tại mỗi điểm phải, sau khi co để tổng≤K thì có r-l+1 đoạn hợp lệ kết thúc ở r.','Kiểm tra tổng của mọi đoạn con.','O(N²)','Dùng cửa sổ trượt trên số không âm; cộng số đoạn mới tạo ở mỗi vị trí phải.','O(N)','',``],
        90:['Đếm tổng≤R rồi trừ tổng≤L-1. Với phần tử không âm, cả hai phép đếm đều dùng cửa sổ trượt.','Liệt kê và kiểm tra mọi đoạn con.','O(N²)','Viết atMost(T) tuyến tính, rồi lấy atMost(R)-atMost(L-1).','O(N)','',``],
        91:['Một cửa sổ hợp lệ khi max-min≤D. Hai deque đơn điệu giữ chỉ số cực đại và cực tiểu hiện hành.','Tính max và min riêng cho mọi đoạn.','O(N²)','Trượt cửa sổ; co trái khi độ chênh vượt D; lưu độ dài lớn nhất.','O(N)','',``],
        92:['Với tổng đoạn [j+1,i], cần pre[i]-pre[j] lớn nhất với i-R≤j≤i-L. Deque giữ prefix nhỏ nhất trong phạm vi chỉ số hợp lệ.','Thử mọi đoạn có độ dài từ L đến R.','O(NR)','Tạo pre, đưa chỉ số mới đủ độ dài vào deque đơn điệu, bỏ chỉ số quá cũ rồi cập nhật ans.','O(N)','',``],
        93:['Tổng đúng K là số đoạn có tổng≤K trừ số đoạn có tổng≤K-1, vì phần tử không âm.','Thử mọi đoạn và so tổng với K.','O(N²)','Dùng atMost(K)-atMost(K-1), mỗi hàm chạy một cửa sổ trượt.','O(N)','',``],
        94:['Sau khi sắp xếp, nếu a[l]+a[r]≥S thì mọi phần tử từ l đến r-1 ghép với a[r] cũng đạt ngưỡng; cộng r-l cặp.','Thử mọi cặp.','O(N²)','Sắp xếp và dùng hai con trỏ, đếm nhiều cặp cùng lúc.','O(NlogN)','',``],
        95:['Nếu a[l]+a[r]≤S thì a[l] ghép được với mọi phần tử từ l+1 đến r; cộng r-l cặp.','Thử mọi cặp.','O(N²)','Sắp xếp và hai con trỏ, đếm theo đầu nhỏ nhất.','O(NlogN)','',``],
        96:['Cố định phần tử đầu. Nếu tổng ba số nhỏ nhất còn có thể chọn đã vượt S thì giảm r; nếu không, mọi phần tử giữa l và r đều hợp lệ cùng a[i],a[l].','Thử mọi bộ ba.','O(N³)','Sắp xếp, cố định i, dùng hai con trỏ và cộng r-l khi tổng≤S.','O(N²)','',``],
        97:['Kadane cho tổng lớn nhất kết thúc tại mỗi vị trí. Khi có nhiều cách đạt cùng tổng kết thúc, giữ số cách; cộng số cách khi đạt global maximum.','Tính tổng mọi đoạn rồi đếm các đoạn có tổng lớn nhất.','O(N²)','Cập nhật tổng kết thúc và số cách tương ứng, rồi cập nhật ans và cnt.','O(N)','',``],
        98:['Mỗi cập nhật cộng V trên [L,R] được biểu diễn bằng diff[L]+=V và diff[R+1]-=V. Prefix của diff khôi phục giá trị từng vị trí.','Áp dụng từng cập nhật lên từng phần tử trong đoạn.','O(NQ)','Ghi hai điểm thay đổi cho mỗi truy vấn; quét một lần để dựng mảng kết quả.','O(N+Q)','',``],
        99:['Bắt đầu từ mảng gốc rồi cộng các hiệu ứng range-add. Mảng hiệu lưu riêng các thay đổi, tránh cập nhật lặp từng phần tử.','Mỗi truy vấn cộng V lên từng vị trí trong [L,R].','O(NQ)','Lưu mảng gốc; áp dụng hai điểm diff mỗi truy vấn; prefix diff và cộng vào a[i].','O(N+Q)','',``],
        100:['diff 2D mã hóa mỗi hình chữ nhật cập nhật bằng bốn góc. Prefix 2D dựng số lần phủ của từng ô; sau đó đếm ô 0 và giá trị lớn nhất.','Với mỗi hình chữ nhật, tăng từng ô bên trong.','O(NMQ)','Ghi bốn góc cho mỗi truy vấn, prefix 2D toàn bảng, rồi quét lấy thống kê.','O(NM+Q)','',``]
    };
    for (let problemNo = 52; problemNo <= 100; problemNo++) {
        const solverId = problemNo + 6;
        const entry = prefixBatch[solverId];
        if (!entry) continue;
        solutions[`solver_${solverId}`] = {
            analysis: `<p>${entry[0]}</p>`, naive: `<p>${entry[1]}</p>`, naiveComplexity: entry[2],
            steps: [{ text: escapeEditorialText(entry[3]), complexity: entry[4] }], complexity: entry[4],
            code: entry[6], note: entry[5] || '', exampleWalkthrough: ''
        };
    }
    window.OJ_SOLUTIONS = solutions;

    function escapeEditorialText(text) {
        return String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
    }
})();

// Complete the live prefix-sum batch. In this bank, article 52 maps to
// reference solver 58 (article number = solver id - 6). These records replace
// the old seed-bank entries for solver ids 88–106 and fill the missing code.
(function () {
    const make = (analysis, naive, naiveComplexity, optimized, complexity, code, note = '') => ({
        analysis: `<p>${analysis}</p>`,
        naive: `<p>${naive}</p>`,
        naiveComplexity,
        steps: [{ text: optimized, complexity }],
        complexity,
        code,
        note
    });
    const data = {
        88: make('Vì các phần tử không âm, khi tổng cửa sổ vượt S, ta tăng đầu trái cho đến khi cửa sổ hợp lệ. Độ dài lớn nhất gặp được là đáp án.', 'Thử mọi đoạn con, tính tổng rồi giữ đoạn dài nhất có tổng không quá S.', 'O(N²)', 'Dùng cửa sổ trượt: thêm phần tử phải, co trái khi tổng > S, cập nhật độ dài.', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    int trai=0, ans=0;
    long long tong=0;
    for (int phai=0; phai<n; phai++) {
        tong+=a[phai];
        while (trai<=phai && tong>S) tong-=a[trai++];
        ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`),
        89: make('Với mỗi đầu phải, sau khi co cửa sổ để tổng không vượt K, mọi điểm bắt đầu từ trái đến phải đều tạo thành đoạn hợp lệ. Có `phai-trai+1` đoạn mới.', 'Liệt kê mọi đoạn con và kiểm tra tổng từng đoạn.', 'O(N²)', 'Cửa sổ trượt trên dãy không âm; cộng số đoạn hợp lệ kết thúc tại từng vị trí.', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    int trai=0;
    long long tong=0, ans=0;
    for (int phai=0; phai<n; phai++) {
        tong+=a[phai];
        while (trai<=phai && tong>K) tong-=a[trai++];
        ans+=phai-trai+1;
    }
    cout << ans << "\\n";
    return 0;
}`),
        90: make('Số đoạn có tổng trong [L,R] bằng số đoạn có tổng ≤ R trừ số đoạn có tổng ≤ L-1. Vì a[i] không âm, mỗi số lượng này tính được bằng cửa sổ trượt.', 'Duyệt mọi đoạn và kiểm tra tổng có nằm trong [L,R] hay không.', 'O(N²)', 'Viết hàm atMost(T) đếm đoạn có tổng ≤ T trong O(N), rồi lấy atMost(R)-atMost(L-1).', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
long long atMost(const vector<long long>& a, long long gioiHan) {
    if (gioiHan<0) return 0;
    int trai=0;
    long long tong=0, cnt=0;
    for (int phai=0; phai<(int)a.size(); phai++) {
        tong+=a[phai];
        while (trai<=phai && tong>gioiHan) tong-=a[trai++];
        cnt+=phai-trai+1;
    }
    return cnt;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long L,R;
    cin >> n >> L >> R;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    cout << atMost(a,R)-atMost(a,L-1) << "\\n";
    return 0;
}`),
        91: make('Một cửa sổ hợp lệ khi giá trị lớn nhất trừ nhỏ nhất không vượt D. Hai deque đơn điệu lưu chỉ số cực đại và cực tiểu để lấy hai giá trị này nhanh.', 'Với mỗi đoạn, quét để tìm min và max rồi kiểm tra hiệu.', 'O(N²)', 'Duy trì deque max/min khi tăng đầu phải; co đầu trái cho đến khi max-min ≤ D.', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long D;
    cin >> n >> D;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    deque<int> maxQ,minQ;
    int trai=0, ans=0;
    for (int phai=0; phai<n; phai++) {
        while (!maxQ.empty() && a[maxQ.back()]<=a[phai]) maxQ.pop_back();
        maxQ.push_back(phai);
        while (!minQ.empty() && a[minQ.back()]>=a[phai]) minQ.pop_back();
        minQ.push_back(phai);
        while (a[maxQ.front()]-a[minQ.front()]>D) {
            if (maxQ.front()==trai) maxQ.pop_front();
            if (minQ.front()==trai) minQ.pop_front();
            trai++;
        }
        ans=max(ans,phai-trai+1);
    }
    cout << ans << "\\n";
    return 0;
}`),
        92: make('Gọi pre[i] là tổng i phần tử đầu. Đoạn kết thúc tại i, có độ dài từ L đến R, bắt đầu sau một chỉ số j thuộc [i-R,i-L]. Cần chọn pre[j] nhỏ nhất trong cửa sổ chỉ số này.', 'Thử mọi đoạn có độ dài từ L đến R rồi tính tổng.', 'O(NR)', 'Dùng deque đơn điệu trên mảng pre: thêm chỉ số vừa đủ độ dài, bỏ chỉ số quá cũ, lấy prefix nhỏ nhất ở đầu deque.', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,L,R;
    cin >> n >> L >> R;
    vector<long long> a(n),pre(n+1,0);
    for (int i=0; i<n; i++) { cin >> a[i]; pre[i+1]=pre[i]+a[i]; }
    deque<int> dq;
    long long ans=LLONG_MIN;
    for (int i=L; i<=n; i++) {
        int them=i-L;
        while (!dq.empty() && pre[dq.back()]>=pre[them]) dq.pop_back();
        dq.push_back(them);
        while (!dq.empty() && dq.front()<i-R) dq.pop_front();
        ans=max(ans,pre[i]-pre[dq.front()]);
    }
    cout << ans << "\\n";
    return 0;
}`),
        93: make('Vì phần tử không âm, số đoạn có tổng đúng K bằng số đoạn có tổng ≤ K trừ số đoạn có tổng ≤ K-1.', 'Liệt kê mọi đoạn rồi so sánh tổng với K.', 'O(N²)', 'Dùng cùng hàm cửa sổ atMost cho hai ngưỡng K và K-1, sau đó lấy hiệu.', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
long long atMost(const vector<long long>& a, long long gioiHan) {
    if (gioiHan<0) return 0;
    int trai=0;
    long long tong=0,cnt=0;
    for (int phai=0; phai<(int)a.size(); phai++) {
        tong+=a[phai];
        while (trai<=phai && tong>gioiHan) tong-=a[trai++];
        cnt+=phai-trai+1;
    }
    return cnt;
}
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    cout << atMost(a,K)-atMost(a,K-1) << "\\n";
    return 0;
}`),
        94: make('Sau khi sắp xếp, nếu a[trai]+a[phai] ≥ S thì mọi phần tử từ trai đến phai-1 ghép với a[phai] đều tạo cặp đạt yêu cầu. Cộng phai-trai cặp rồi giảm phai.', 'Thử tất cả cặp chỉ số và kiểm tra tổng.', 'O(N²)', 'Sắp xếp rồi dùng hai con trỏ để đếm nhiều cặp trong một bước.', 'O(NlogN)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    int trai=0,phai=n-1;
    long long ans=0;
    while (trai<phai) {
        if (a[trai]+a[phai]>=S) { ans+=phai-trai; phai--; }
        else trai++;
    }
    cout << ans << "\\n";
    return 0;
}`),
        95: make('Sau khi sắp xếp, nếu a[trai]+a[phai] ≤ S thì a[trai] ghép được với tất cả phần tử ở các vị trí trai+1 đến phai. Cộng phai-trai cặp rồi tăng trai.', 'Thử tất cả cặp chỉ số và kiểm tra tổng.', 'O(N²)', 'Sắp xếp và dùng hai con trỏ, mỗi bước đếm cả nhóm cặp có chung đầu nhỏ nhất.', 'O(NlogN)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    int trai=0,phai=n-1;
    long long ans=0;
    while (trai<phai) {
        if (a[trai]+a[phai]<=S) { ans+=phai-trai; trai++; }
        else phai--;
    }
    cout << ans << "\\n";
    return 0;
}`),
        96: make('Sau khi sắp xếp, cố định phần tử đầu a[i]. Nếu a[i]+a[trai]+a[phai] ≤ S, mọi lựa chọn vị trí thứ ba từ trai+1 đến phai đều hợp lệ; cộng phai-trai rồi tăng trai.', 'Thử tất cả bộ ba chỉ số.', 'O(N³)', 'Sắp xếp, cố định i và dùng hai con trỏ để đếm theo nhóm.', 'O(N²)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long S;
    cin >> n >> S;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    sort(a.begin(),a.end());
    long long ans=0;
    for (int i=0; i<n-2; i++) {
        int trai=i+1,phai=n-1;
        while (trai<phai) {
            if (a[i]+a[trai]+a[phai]<=S) { ans+=phai-trai; trai++; }
            else phai--;
        }
    }
    cout << ans << "\\n";
    return 0;
}`),
        97: make('Kadane lưu tổng lớn nhất của đoạn kết thúc tại i và số đoạn đạt tổng ấy. Mỗi khi nối tiếp hoặc bắt đầu đoạn mới, cập nhật số cách; sau đó so với đáp án toàn cục.', 'Tính tổng của mọi đoạn con, tìm tổng lớn nhất rồi đếm số đoạn đạt tổng đó.', 'O(N²)', 'Duy trì tổng tốt nhất kết thúc tại mỗi vị trí cùng số cách tạo ra nó; gộp số cách khi bằng đáp án.', 'O(N)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<long long> a(n);
    for (int i=0; i<n; i++) cin >> a[i];
    long long endBest=a[0],best=a[0],cntEnd=1,cnt=1;
    for (int i=1; i<n; i++) {
        long long noi=endBest+a[i];
        if (noi>a[i]) endBest=noi;
        else if (noi<a[i]) { endBest=a[i]; cntEnd=1; }
        else { endBest=a[i]; cntEnd++; }
        if (endBest>best) { best=endBest; cnt=cntEnd; }
        else if (endBest==best) cnt+=cntEnd;
    }
    cout << best << " " << cnt << "\\n";
    return 0;
}`),
        98: make('Mỗi lần cộng V lên đoạn [L,R] tạo hai điểm thay đổi: diff[L]+=V và diff[R+1]-=V. Lấy tổng tiền tố của diff sẽ khôi phục giá trị tại từng vị trí.', 'Với mỗi cập nhật, cộng V lần lượt vào mọi phần tử thuộc đoạn.', 'O(NQ)', 'Ghi hai điểm thay đổi cho mỗi truy vấn, sau đó quét mảng một lần để dựng kết quả.', 'O(N+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q;
    cin >> n >> q;
    vector<long long> diff(n+2,0);
    while (q--) {
        int l,r;
        long long v;
        cin >> l >> r >> v;
        diff[l]+=v;
        diff[r+1]-=v;
    }
    long long tong=0;
    for (int i=1; i<=n; i++) {
        tong+=diff[i];
        cout << tong << (i==n?'\\n':' ');
    }
    return 0;
}`),
        99: make('Ta cần áp dụng nhiều cập nhật đoạn trên mảng ban đầu. Lưu phần thay đổi bằng mảng hiệu; sau cùng cộng prefix của diff vào từng phần tử gốc.', 'Mỗi truy vấn đi qua cả đoạn và cập nhật trực tiếp từng phần tử.', 'O(NQ)', 'Dùng diff cho mọi cập nhật rồi khôi phục mỗi giá trị cuối cùng trong một lượt quét.', 'O(N+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q;
    cin >> n >> q;
    vector<long long> a(n),diff(n+2,0);
    for (int i=0; i<n; i++) cin >> a[i];
    while (q--) {
        int l,r;
        long long v;
        cin >> l >> r >> v;
        diff[l]+=v;
        diff[r+1]-=v;
    }
    long long thayDoi=0;
    for (int i=1; i<=n; i++) {
        thayDoi+=diff[i];
        cout << a[i-1]+thayDoi << (i==n?'\\n':' ');
    }
    return 0;
}`),
        100: make('Mỗi đoạn được phủ tăng giá trị các vị trí trong đoạn thêm 1. Mảng hiệu ghi hai biên cho mỗi đoạn; sau khi lấy prefix, đếm vị trí không được phủ và tìm số lần phủ lớn nhất.', 'Với mỗi đoạn phủ, tăng từng ô trong đoạn rồi thống kê sau tất cả truy vấn.', 'O(NQ)', 'Dùng mảng hiệu để biểu diễn mỗi phủ bằng hai phép cập nhật, rồi quét một lần để lấy hai thống kê.', 'O(N+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q;
    cin >> n >> q;
    vector<long long> diff(n+2,0);
    while (q--) {
        int l,r;
        cin >> l >> r;
        diff[l]++;
        diff[r+1]--;
    }
    long long tong=0,khongPhu=0,maxPhu=0;
    for (int i=1; i<=n; i++) {
        tong+=diff[i];
        if (tong==0) khongPhu++;
        maxPhu=max(maxPhu,tong);
    }
    cout << khongPhu << " " << maxPhu << "\\n";
    return 0;
}`),
        101: make('Sau khi thực hiện tất cả cập nhật cộng đoạn, cần đếm số vị trí có giá trị ít nhất K. Mảng hiệu cho phép khôi phục giá trị từng vị trí trong một lượt.', 'Áp dụng từng cập nhật vào toàn bộ phần tử của đoạn rồi đếm.', 'O(NQ)', 'Lưu hiệu của mỗi cập nhật bằng hai điểm, lấy prefix và đếm những giá trị ≥ K.', 'O(N+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q;
    long long K;
    cin >> n >> q >> K;
    vector<long long> diff(n+2,0);
    while (q--) {
        int l,r;
        long long v;
        cin >> l >> r >> v;
        diff[l]+=v;
        diff[r+1]-=v;
    }
    long long tong=0,ans=0;
    for (int i=1; i<=n; i++) { tong+=diff[i]; if (tong>=K) ans++; }
    cout << ans << "\\n";
    return 0;
}`),
        102: make('Các cập nhật đoạn được lưu bằng mảng hiệu. Quét một lần khôi phục giá trị từng vị trí và tạo prefix tổng, sau đó mỗi truy vấn tổng đoạn được trả lời bằng hai prefix.', 'Áp dụng từng cập nhật trên mỗi ô rồi quét mỗi truy vấn để cộng đoạn.', 'O(NQ+N·T)', 'Dùng diff để khôi phục mảng sau cập nhật, xây prefix sum và trả lời mỗi truy vấn bằng pre[R]-pre[L-1].', 'O(N+Q+T)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,q,t;
    cin >> n >> q >> t;
    vector<long long> diff(n+2,0),pre(n+1,0);
    while (q--) {
        int l,r;
        long long v;
        cin >> l >> r >> v;
        diff[l]+=v;
        diff[r+1]-=v;
    }
    long long thayDoi=0;
    for (int i=1; i<=n; i++) {
        thayDoi+=diff[i];
        pre[i]=pre[i-1]+thayDoi;
    }
    while (t--) {
        int l,r;
        cin >> l >> r;
        cout << pre[r]-pre[l-1] << "\\n";
    }
    return 0;
}`),
        103: make('Cập nhật hình chữ nhật [x1..x2]×[y1..y2] được mã hóa bằng bốn góc của mảng hiệu 2D. Prefix 2D khôi phục mức thay đổi ở mỗi ô.', 'Với mỗi thao tác, duyệt tất cả ô trong hình chữ nhật để cộng V.', 'O(NMQ)', 'Ghi bốn điểm hiệu cho mỗi hình chữ nhật, lấy prefix 2D và in ma trận sau cập nhật.', 'O(NM+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m,q;
    cin >> n >> m >> q;
    vector<vector<long long>> diff(n+2,vector<long long>(m+2,0));
    while (q--) {
        int x1,y1,x2,y2;
        long long v;
        cin >> x1 >> y1 >> x2 >> y2 >> v;
        diff[x1][y1]+=v;
        diff[x1][y2+1]-=v;
        diff[x2+1][y1]-=v;
        diff[x2+1][y2+1]+=v;
    }
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++)
        diff[i][j]+=diff[i-1][j]+diff[i][j-1]-diff[i-1][j-1];
    for (int i=1; i<=n; i++) {
        for (int j=1; j<=m; j++) cout << diff[i][j] << (j==m?'\\n':' ');
    }
    return 0;
}`),
        104: make('Ma trận sau cập nhật bằng ma trận ban đầu cộng với giá trị phủ thu được từ mảng hiệu 2D. Mỗi hình chữ nhật chỉ cần bốn điểm cập nhật.', 'Mỗi truy vấn đi qua mọi ô trong hình chữ nhật và cộng trực tiếp lên ma trận.', 'O(NMQ)', 'Tạo ma trận hiệu 2D cho các cập nhật, lấy prefix 2D rồi cộng từng ô với ma trận ban đầu.', 'O(NM+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m,q;
    cin >> n >> m >> q;
    vector<vector<long long>> a(n+1,vector<long long>(m+1,0));
    vector<vector<long long>> diff(n+2,vector<long long>(m+2,0));
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++) cin >> a[i][j];
    while (q--) {
        int x1,y1,x2,y2;
        long long v;
        cin >> x1 >> y1 >> x2 >> y2 >> v;
        diff[x1][y1]+=v;
        diff[x1][y2+1]-=v;
        diff[x2+1][y1]-=v;
        diff[x2+1][y2+1]+=v;
    }
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++)
        diff[i][j]+=diff[i-1][j]+diff[i][j-1]-diff[i-1][j-1];
    for (int i=1; i<=n; i++) {
        for (int j=1; j<=m; j++) cout << a[i][j]+diff[i][j] << (j==m?'\\n':' ');
    }
    return 0;
}`),
        105: make('Mỗi thao tác phủ một hình chữ nhật làm số lần phủ các ô trong đó tăng 1. Mảng hiệu 2D hỗ trợ mọi thao tác trong O(1); sau đó prefix 2D cho biết mức phủ từng ô.', 'Với từng hình chữ nhật, tăng trực tiếp số phủ của từng ô bên trong.', 'O(NMQ)', 'Mỗi hình chữ nhật tạo bốn điểm hiệu. Khôi phục ma trận phủ, rồi đếm ô có mức phủ 0 và tìm mức phủ lớn nhất.', 'O(NM+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m,q;
    cin >> n >> m >> q;
    vector<vector<long long>> diff(n+2,vector<long long>(m+2,0));
    while (q--) {
        int x1,y1,x2,y2;
        cin >> x1 >> y1 >> x2 >> y2;
        diff[x1][y1]++;
        diff[x1][y2+1]--;
        diff[x2+1][y1]--;
        diff[x2+1][y2+1]++;
    }
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++)
        diff[i][j]+=diff[i-1][j]+diff[i][j-1]-diff[i-1][j-1];
    long long khongPhu=0,maxPhu=0;
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++) {
        if (diff[i][j]==0) khongPhu++;
        maxPhu=max(maxPhu,diff[i][j]);
    }
    cout << khongPhu << " " << maxPhu << "\\n";
    return 0;
}`),
        106: make('Sau các cập nhật hình chữ nhật, cần đếm số ô có giá trị cộng dồn ít nhất K. Prefix 2D trên ma trận hiệu khôi phục giá trị thay đổi của từng ô.', 'Cộng trực tiếp V vào mọi ô mỗi hình chữ nhật rồi đếm ô thỏa mãn.', 'O(NMQ)', 'Dùng bốn điểm cập nhật cho mỗi hình chữ nhật, lấy prefix 2D và đếm số ô có giá trị ≥ K.', 'O(NM+Q)', `#include <bits/stdc++.h>
using namespace std;
int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int n,m,q;
    long long K;
    cin >> n >> m >> q >> K;
    vector<vector<long long>> diff(n+2,vector<long long>(m+2,0));
    while (q--) {
        int x1,y1,x2,y2;
        long long v;
        cin >> x1 >> y1 >> x2 >> y2 >> v;
        diff[x1][y1]+=v;
        diff[x1][y2+1]-=v;
        diff[x2+1][y1]-=v;
        diff[x2+1][y2+1]+=v;
    }
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++)
        diff[i][j]+=diff[i-1][j]+diff[i][j-1]-diff[i-1][j-1];
    long long ans=0;
    for (int i=1; i<=n; i++) for (int j=1; j<=m; j++) if (diff[i][j]>=K) ans++;
    cout << ans << "\\n";
    return 0;
}`)
    };
    for (const [id, solution] of Object.entries(data)) window.OJ_SOLUTIONS[`solver_${id}`] = solution;
})();

// Readable, multi-line formatting for the C++ editorials (solver ids 58–106).
(function () {
    const formattedCode = {"solver_58":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    vector<long long> a(n), pre(n + 1, 0);\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        pre[i + 1] = pre[i] + a[i];\n    }\n    while (q--) {\n        int l, r;\n        cin >> l >> r;\n        if (l > r)\n            swap(l, r);\n        cout << pre[r] - pre[l - 1] << \"\\n\";\n    }\n    return 0;\n}","solver_59":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    vector<long long> a(n), pre(n + 1, 0);\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        pre[i + 1] = pre[i];\n        if (a[i] % 2 == 0)\n            pre[i + 1] += a[i];\n    }\n    while (q--) {\n        int l, r;\n        cin >> l >> r;\n        if (l > r)\n            swap(l, r);\n        cout << pre[r] - pre[l - 1] << \"\\n\";\n    }\n    return 0;\n}","solver_60":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, k;\n    cin >> n >> k;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    long long tong = 0, ans = LLONG_MIN;\n    for (int i = 0; i < n; i++) {\n        tong += a[i];\n        if (i >= k)\n            tong -= a[i - k];\n        if (i >= k - 1)\n            ans = max(ans, tong);\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_61":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    long long tong = 0;\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        tong += a[i];\n    }\n    long long pre = 0, ans = LLONG_MAX;\n    int viTri = 1;\n    for (int i = 1; i < n; i++) {\n        pre += a[i - 1];\n        long long chenhlech = llabs(tong - 2 * pre);\n        if (chenhlech < ans) {\n            ans = chenhlech;\n            viTri = i;\n        }\n    }\n    cout << ans << \" \" << viTri << \"\\n\";\n    return 0;\n}","solver_62":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    long long tong = a[0], ans = a[0];\n    for (int i = 1; i < n; i++) {\n        tong = max(a[i], tong + a[i]);\n        ans = max(ans, tong);\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_63":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    vector<long long> a(n), pre(n + 1, 0);\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        pre[i + 1] = pre[i] + a[i];\n    }\n    while (q--) {\n        int l, r;\n        cin >> l >> r;\n        if (l <= r)\n            cout << pre[r] - pre[l - 1] << \"\\n\";\n        else\n            cout << pre[n] - pre[l - 1] + pre[r] << \"\\n\";\n    }\n    return 0;\n}","solver_64":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    long long tong = 0;\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        tong += a[i];\n    }\n    long long maxEnd = a[0], maxAns = a[0], minEnd = a[0], minAns = a[0];\n    for (int i = 1; i < n; i++) {\n        maxEnd = max(a[i], maxEnd + a[i]);\n        maxAns = max(maxAns, maxEnd);\n        minEnd = min(a[i], minEnd + a[i]);\n        minAns = min(minAns, minEnd);\n    }\n    if (maxAns < 0)\n        cout << maxAns << \"\\n\";\n    else\n        cout << max(maxAns, tong - minAns) << \"\\n\";\n    return 0;\n}","solver_65":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    string s;\n    cin >> s;\n    vector<vector<int>> pre(26, vector<int>(n + 1, 0));\n    for (int i = 1; i <= n; i++) {\n        for (int c = 0; c < 26; c++)\n            pre[c][i] = pre[c][i - 1];\n        pre[s[i - 1] - 'a'][i]++;\n    }\n    while (q--) {\n        int l, r;\n        char c;\n        cin >> l >> r >> c;\n        cout << pre[c - 'a'][r] - pre[c - 'a'][l - 1] << \"\\n\";\n    }\n    return 0;\n}","solver_66":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, p;\n    cin >> n >> p;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    long long trai = 0, cur = 0;\n    for (int i = p - 2; i >= 0; i--) {\n        cur += a[i];\n        trai = max(trai, cur);\n    }\n    long long phai = 0;\n    cur = 0;\n    for (int i = p; i < n; i++) {\n        cur += a[i];\n        phai = max(phai, cur);\n    }\n    cout << a[p - 1] + trai + phai << \"\\n\";\n    return 0;\n}","solver_67":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    cin >> n;\n    vector<long long> a(n), left(n), right(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    long long cur = a[0];\n    left[0] = cur;\n    for (int i = 1; i < n; i++) {\n        cur = max(a[i], cur + a[i]);\n        left[i] = max(left[i - 1], cur);\n    }\n    cur = a[n - 1];\n    right[n - 1] = cur;\n    for (int i = n - 2; i >= 0; i--) {\n        cur = max(a[i], cur + a[i]);\n        right[i] = max(right[i + 1], cur);\n    }\n    long long ans = LLONG_MIN;\n    for (int i = 0; i + 1 < n; i++)\n        ans = max(ans, left[i] + right[i + 1]);\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_68":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, q;\n    cin >> n >> m >> q;\n    vector<vector<long long>> a(n + 1, vector<long long>(m + 1, 0)),\n        pre(n + 1, vector<long long>(m + 1, 0));\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++) {\n            cin >> a[i][j];\n            pre[i][j] = a[i][j] + pre[i - 1][j] + pre[i][j - 1] - pre[i - 1][j - 1];\n        }\n    while (q--) {\n        int x1, y1, x2, y2;\n        cin >> x1 >> y1 >> x2 >> y2;\n        cout << pre[x2][y2] - pre[x1 - 1][y2] - pre[x2][y1 - 1] + pre[x1 - 1][y1 - 1] << \"\\n\";\n    }\n    return 0;\n}","solver_69":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    cin >> n >> m;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = 0;\n    for (int top = 0; top < n; top++) {\n        vector<long long> col(m, 0);\n        for (int bot = top; bot < n; bot++) {\n            for (int j = 0; j < m; j++)\n                col[j] += a[bot][j];\n            unordered_map<long long, long long> cnt;\n            cnt[0] = 1;\n            long long pre = 0;\n            for (int j = 0; j < m; j++) {\n                pre += col[j];\n                ans += cnt[pre];\n                cnt[pre]++;\n            }\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_70":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    long long x;\n    cin >> n >> m >> x;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = 0;\n    for (int top = 0; top < n; top++) {\n        vector<long long> col(m, 0);\n        for (int bot = top; bot < n; bot++) {\n            for (int j = 0; j < m; j++)\n                col[j] += a[bot][j];\n            unordered_map<long long, long long> cnt;\n            cnt[0] = 1;\n            long long pre = 0;\n            for (int j = 0; j < m; j++) {\n                pre += col[j];\n                ans += cnt[pre - x];\n                cnt[pre]++;\n            }\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_71":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    cin >> n >> m;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = LLONG_MIN;\n    for (int top = 0; top < n; top++) {\n        vector<long long> col(m, 0);\n        for (int bot = top; bot < n; bot++) {\n            for (int j = 0; j < m; j++)\n                col[j] += a[bot][j];\n            long long cur = col[0];\n            for (int j = 1; j < m; j++) {\n                cur = max(col[j], cur + col[j]);\n                ans = max(ans, cur);\n            }\n            ans = max(ans, col[0]);\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_72":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, k;\n    cin >> n >> m >> k;\n    vector<vector<long long>> pre(n + 1, vector<long long>(m + 1, 0));\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++) {\n            long long x;\n            cin >> x;\n            pre[i][j] = x + pre[i - 1][j] + pre[i][j - 1] - pre[i - 1][j - 1];\n        }\n    long long ans = LLONG_MIN;\n    for (int i = k; i <= n; i++)\n        for (int j = k; j <= m; j++)\n            ans = max(ans, pre[i][j] - pre[i - k][j] - pre[i][j - k] + pre[i - k][j - k]);\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_73":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, k;\n    cin >> n >> m >> k;\n    vector<vector<long long>> pre(n + 1, vector<long long>(m + 1, 0));\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++) {\n            long long x;\n            cin >> x;\n            pre[i][j] = x + pre[i - 1][j] + pre[i][j - 1] - pre[i - 1][j - 1];\n        }\n    long long ans = 0;\n    for (int i = k; i <= n; i++)\n        for (int j = k; j <= m; j++) {\n            long long tong = pre[i][j] - pre[i - k][j] - pre[i][j - k] + pre[i - k][j - k];\n            if (tong % 2 == 0)\n                ans++;\n        }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_74":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    cin >> n >> m;\n    vector<long long> h(m, 0);\n    long long ans = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < m; j++) {\n            int x;\n            cin >> x;\n            if (x == 1)\n                h[j]++;\n            else\n                h[j] = 0;\n        }\n        stack<int> st;\n        for (int j = 0; j <= m; j++) {\n            long long cur = 0;\n            if (j < m)\n                cur = h[j];\n            while (!st.empty() && h[st.top()] >= cur) {\n                long long cao = h[st.top()];\n                st.pop();\n                long long trai = 0;\n                if (!st.empty())\n                    trai = st.top() + 1;\n                ans = max(ans, cao * (j - trai));\n            }\n            if (j < m)\n                st.push(j);\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_75":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    cin >> n >> m;\n    vector<long long> h(m, 0);\n    long long ans = 0;\n    for (int i = 0; i < n; i++) {\n        for (int j = 0; j < m; j++) {\n            int x;\n            cin >> x;\n            if (x == 1)\n                h[j]++;\n            else\n                h[j] = 0;\n        }\n        vector<int> l(m), r(m), st;\n        for (int j = 0; j < m; j++) {\n            while (!st.empty() && h[st.back()] >= h[j])\n                st.pop_back();\n            if (st.empty())\n                l[j] = -1;\n            else\n                l[j] = st.back();\n            st.push_back(j);\n        }\n        st.clear();\n        for (int j = m - 1; j >= 0; j--) {\n            while (!st.empty() && h[st.back()] > h[j])\n                st.pop_back();\n            if (st.empty())\n                r[j] = m;\n            else\n                r[j] = st.back();\n            st.push_back(j);\n        }\n        for (int j = 0; j < m; j++)\n            ans += h[j] * (j - l[j]) * (r[j] - j);\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_76":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    long long mod;\n    cin >> n >> m >> mod;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = 0;\n    for (int top = 0; top < n; top++) {\n        vector<long long> col(m, 0);\n        for (int bot = top; bot < n; bot++) {\n            for (int j = 0; j < m; j++)\n                col[j] += a[bot][j];\n            unordered_map<long long, long long> cnt;\n            cnt[0] = 1;\n            long long pre = 0;\n            for (int j = 0; j < m; j++) {\n                pre = ((pre + col[j]) % mod + mod) % mod;\n                ans += cnt[pre];\n                cnt[pre]++;\n            }\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_77":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    long long S;\n    cin >> n >> m >> S;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = LLONG_MAX;\n    for (int top = 0; top < n; top++) {\n        vector<long long> col(m, 0);\n        for (int bot = top; bot < n; bot++) {\n            for (int j = 0; j < m; j++)\n                col[j] += a[bot][j];\n            multiset<long long> s;\n            s.insert(0);\n            long long pre = 0;\n            for (int j = 0; j < m; j++) {\n                pre += col[j];\n                auto it = s.lower_bound(pre - S);\n                if (it != s.end())\n                    ans = min(ans, llabs(pre - *it - S));\n                if (it != s.begin()) {\n                    --it;\n                    ans = min(ans, llabs(pre - *it - S));\n                }\n                s.insert(pre);\n            }\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_78":"#include <bits/stdc++.h>\nusing namespace std;\nlong long solve(vector<vector<long long>> &a) {\n    int n = a.size(), m = a[0].size();\n    vector<vector<long long>> band(n, vector<long long>(n, LLONG_MIN));\n    for (int l = 0; l < n; l++) {\n        vector<long long> c(m, 0);\n        for (int r = l; r < n; r++) {\n            for (int j = 0; j < m; j++)\n                c[j] += a[r][j];\n            long long cur = c[0];\n            band[l][r] = cur;\n            for (int j = 1; j < m; j++) {\n                cur = max(c[j], cur + c[j]);\n                band[l][r] = max(band[l][r], cur);\n            }\n        }\n    }\n    vector<long long> x(n), y(n);\n    for (int k = 0; k < n; k++) {\n        if (k > 0)\n            x[k] = x[k - 1];\n        else\n            x[k] = LLONG_MIN;\n        for (int l = 0; l <= k; l++)\n            x[k] = max(x[k], band[l][k]);\n    }\n    for (int k = n - 1; k >= 0; k--) {\n        if (k + 1 < n)\n            y[k] = y[k + 1];\n        else\n            y[k] = LLONG_MIN;\n        for (int r = k; r < n; r++)\n            y[k] = max(y[k], band[k][r]);\n    }\n    long long ans = LLONG_MIN;\n    for (int k = 0; k + 1 < n; k++)\n        ans = max(ans, x[k] + y[k + 1]);\n    return ans;\n}\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m;\n    cin >> n >> m;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = solve(a);\n    vector<vector<long long>> b(m, vector<long long>(n));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            b[j][i] = a[i][j];\n    cout << max(ans, solve(b)) << \"\\n\";\n    return 0;\n}","solver_79":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, w;\n    cin >> n >> m >> w;\n    vector<vector<long long>> a(n, vector<long long>(m));\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < m; j++)\n            cin >> a[i][j];\n    long long ans = LLONG_MIN;\n    for (int top = 0; top < n; top++) {\n        vector<long long> c(m, 0);\n        for (int bot = top; bot < n; bot++) {\n            for (int j = 0; j < m; j++)\n                c[j] += a[bot][j];\n            vector<long long> pre(m + 1, 0);\n            for (int j = 1; j <= m; j++)\n                pre[j] = pre[j - 1] + c[j - 1];\n            deque<int> dq;\n            for (int r = 1; r <= m; r++) {\n                int add = r - 1;\n                while (!dq.empty() && pre[dq.back()] >= pre[add])\n                    dq.pop_back();\n                dq.push_back(add);\n                while (!dq.empty() && dq.front() < r - w)\n                    dq.pop_front();\n                ans = max(ans, pre[r] - pre[dq.front()]);\n            }\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_80":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long k;\n    cin >> n >> k;\n    unordered_map<long long, long long> cnt;\n    cnt[0] = 1;\n    long long pre = 0, ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        pre += x;\n        ans += cnt[pre - k];\n        cnt[pre]++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_81":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long m;\n    cin >> n >> m;\n    unordered_map<long long, long long> cnt;\n    cnt[0] = 1;\n    long long pre = 0, ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        pre = ((pre + x) % m + m) % m;\n        ans += cnt[pre];\n        cnt[pre]++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_82":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long s;\n    cin >> n >> s;\n    unordered_map<long long, long long> cnt;\n    long long ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        ans += cnt[s - x];\n        cnt[x]++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_83":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long m;\n    cin >> n >> m;\n    unordered_map<long long, long long> cnt;\n    long long ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        long long r = (x % m + m) % m;\n        ans += cnt[(m - r) % m];\n        cnt[r]++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_84":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    cin >> n;\n    long long chan = 1, le = 0, ans = 0;\n    int parity = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        parity ^= (llabs(x) % 2);\n        if (parity == 0) {\n            ans += chan;\n            chan++;\n        } else {\n            ans += le;\n            le++;\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_85":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long k;\n    cin >> n >> k;\n    unordered_map<long long, long long> cnt;\n    cnt[0] = 1;\n    long long pre = 0, ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        pre ^= x;\n        ans += cnt[pre ^ k];\n        cnt[pre]++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_86":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long d;\n    cin >> n >> d;\n    unordered_map<long long, long long> cnt;\n    long long ans = 0;\n    for (int i = 0; i < n; i++) {\n        long long x;\n        cin >> x;\n        ans += cnt[x - d];\n        cnt[x]++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_87":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long s;\n    cin >> n >> s;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    sort(a.begin(), a.end());\n    long long ans = 0;\n    for (int i = 0; i < n - 2; i++) {\n        int l = i + 1, r = n - 1;\n        while (l < r) {\n            long long tong = a[i] + a[l] + a[r];\n            if (tong < s)\n                l++;\n            else if (tong > s)\n                r--;\n            else if (a[l] == a[r]) {\n                long long c = r - l + 1;\n                ans += c * (c - 1) / 2;\n                break;\n            } else {\n                long long x = a[l], y = a[r], cx = 0, cy = 0;\n                while (l < r && a[l] == x) {\n                    cx++;\n                    l++;\n                }\n                while (r >= l && a[r] == y) {\n                    cy++;\n                    r--;\n                }\n                ans += cx * cy;\n            }\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_88":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long S;\n    cin >> n >> S;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    int trai = 0, ans = 0;\n    long long tong = 0;\n    for (int phai = 0; phai < n; phai++) {\n        tong += a[phai];\n        while (trai <= phai && tong > S)\n            tong -= a[trai++];\n        ans = max(ans, phai - trai + 1);\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_89":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long K;\n    cin >> n >> K;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    int trai = 0;\n    long long tong = 0, ans = 0;\n    for (int phai = 0; phai < n; phai++) {\n        tong += a[phai];\n        while (trai <= phai && tong > K)\n            tong -= a[trai++];\n        ans += phai - trai + 1;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_90":"#include <bits/stdc++.h>\nusing namespace std;\nlong long atMost(const vector<long long> &a, long long gioiHan) {\n    if (gioiHan < 0)\n        return 0;\n    int trai = 0;\n    long long tong = 0, cnt = 0;\n    for (int phai = 0; phai < (int)a.size(); phai++) {\n        tong += a[phai];\n        while (trai <= phai && tong > gioiHan)\n            tong -= a[trai++];\n        cnt += phai - trai + 1;\n    }\n    return cnt;\n}\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long L, R;\n    cin >> n >> L >> R;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    cout << atMost(a, R) - atMost(a, L - 1) << \"\\n\";\n    return 0;\n}","solver_91":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long D;\n    cin >> n >> D;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    deque<int> maxQ, minQ;\n    int trai = 0, ans = 0;\n    for (int phai = 0; phai < n; phai++) {\n        while (!maxQ.empty() && a[maxQ.back()] <= a[phai])\n            maxQ.pop_back();\n        maxQ.push_back(phai);\n        while (!minQ.empty() && a[minQ.back()] >= a[phai])\n            minQ.pop_back();\n        minQ.push_back(phai);\n        while (a[maxQ.front()] - a[minQ.front()] > D) {\n            if (maxQ.front() == trai)\n                maxQ.pop_front();\n            if (minQ.front() == trai)\n                minQ.pop_front();\n            trai++;\n        }\n        ans = max(ans, phai - trai + 1);\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_92":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, L, R;\n    cin >> n >> L >> R;\n    vector<long long> a(n), pre(n + 1, 0);\n    for (int i = 0; i < n; i++) {\n        cin >> a[i];\n        pre[i + 1] = pre[i] + a[i];\n    }\n    deque<int> dq;\n    long long ans = LLONG_MIN;\n    for (int i = L; i <= n; i++) {\n        int them = i - L;\n        while (!dq.empty() && pre[dq.back()] >= pre[them])\n            dq.pop_back();\n        dq.push_back(them);\n        while (!dq.empty() && dq.front() < i - R)\n            dq.pop_front();\n        ans = max(ans, pre[i] - pre[dq.front()]);\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_93":"#include <bits/stdc++.h>\nusing namespace std;\nlong long atMost(const vector<long long> &a, long long gioiHan) {\n    if (gioiHan < 0)\n        return 0;\n    int trai = 0;\n    long long tong = 0, cnt = 0;\n    for (int phai = 0; phai < (int)a.size(); phai++) {\n        tong += a[phai];\n        while (trai <= phai && tong > gioiHan)\n            tong -= a[trai++];\n        cnt += phai - trai + 1;\n    }\n    return cnt;\n}\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long K;\n    cin >> n >> K;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    cout << atMost(a, K) - atMost(a, K - 1) << \"\\n\";\n    return 0;\n}","solver_94":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long S;\n    cin >> n >> S;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    sort(a.begin(), a.end());\n    int trai = 0, phai = n - 1;\n    long long ans = 0;\n    while (trai < phai) {\n        if (a[trai] + a[phai] >= S) {\n            ans += phai - trai;\n            phai--;\n        } else\n            trai++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_95":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long S;\n    cin >> n >> S;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    sort(a.begin(), a.end());\n    int trai = 0, phai = n - 1;\n    long long ans = 0;\n    while (trai < phai) {\n        if (a[trai] + a[phai] <= S) {\n            ans += phai - trai;\n            trai++;\n        } else\n            phai--;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_96":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    long long S;\n    cin >> n >> S;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    sort(a.begin(), a.end());\n    long long ans = 0;\n    for (int i = 0; i < n - 2; i++) {\n        int trai = i + 1, phai = n - 1;\n        while (trai < phai) {\n            if (a[i] + a[trai] + a[phai] <= S) {\n                ans += phai - trai;\n                trai++;\n            } else\n                phai--;\n        }\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_97":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n;\n    cin >> n;\n    vector<long long> a(n);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    long long endBest = a[0], best = a[0], cntEnd = 1, cnt = 1;\n    for (int i = 1; i < n; i++) {\n        long long noi = endBest + a[i];\n        if (noi > a[i])\n            endBest = noi;\n        else if (noi < a[i]) {\n            endBest = a[i];\n            cntEnd = 1;\n        } else {\n            endBest = a[i];\n            cntEnd++;\n        }\n        if (endBest > best) {\n            best = endBest;\n            cnt = cntEnd;\n        } else if (endBest == best)\n            cnt += cntEnd;\n    }\n    cout << best << \" \" << cnt << \"\\n\";\n    return 0;\n}","solver_98":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    vector<long long> diff(n + 2, 0);\n    while (q--) {\n        int l, r;\n        long long v;\n        cin >> l >> r >> v;\n        diff[l] += v;\n        diff[r + 1] -= v;\n    }\n    long long tong = 0;\n    for (int i = 1; i <= n; i++) {\n        tong += diff[i];\n        if (i > 1)\n            cout << ' ';\n        cout << tong;\n    }\n    cout << \"\\n\";\n    return 0;\n}","solver_99":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    vector<long long> a(n), diff(n + 2, 0);\n    for (int i = 0; i < n; i++)\n        cin >> a[i];\n    while (q--) {\n        int l, r;\n        long long v;\n        cin >> l >> r >> v;\n        diff[l] += v;\n        diff[r + 1] -= v;\n    }\n    long long thayDoi = 0;\n    for (int i = 1; i <= n; i++) {\n        thayDoi += diff[i];\n        if (i > 1)\n            cout << ' ';\n        cout << a[i - 1] + thayDoi;\n    }\n    cout << \"\\n\";\n    return 0;\n}","solver_100":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    cin >> n >> q;\n    vector<long long> diff(n + 2, 0);\n    while (q--) {\n        int l, r;\n        cin >> l >> r;\n        diff[l]++;\n        diff[r + 1]--;\n    }\n    long long tong = 0, khongPhu = 0, maxPhu = 0;\n    for (int i = 1; i <= n; i++) {\n        tong += diff[i];\n        if (tong == 0)\n            khongPhu++;\n        maxPhu = max(maxPhu, tong);\n    }\n    cout << khongPhu << \" \" << maxPhu << \"\\n\";\n    return 0;\n}","solver_101":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q;\n    long long K;\n    cin >> n >> q >> K;\n    vector<long long> diff(n + 2, 0);\n    while (q--) {\n        int l, r;\n        long long v;\n        cin >> l >> r >> v;\n        diff[l] += v;\n        diff[r + 1] -= v;\n    }\n    long long tong = 0, ans = 0;\n    for (int i = 1; i <= n; i++) {\n        tong += diff[i];\n        if (tong >= K)\n            ans++;\n    }\n    cout << ans << \"\\n\";\n    return 0;\n}","solver_102":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, q, t;\n    cin >> n >> q >> t;\n    vector<long long> diff(n + 2, 0), pre(n + 1, 0);\n    while (q--) {\n        int l, r;\n        long long v;\n        cin >> l >> r >> v;\n        diff[l] += v;\n        diff[r + 1] -= v;\n    }\n    long long thayDoi = 0;\n    for (int i = 1; i <= n; i++) {\n        thayDoi += diff[i];\n        pre[i] = pre[i - 1] + thayDoi;\n    }\n    while (t--) {\n        int l, r;\n        cin >> l >> r;\n        cout << pre[r] - pre[l - 1] << \"\\n\";\n    }\n    return 0;\n}","solver_103":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, q;\n    cin >> n >> m >> q;\n    vector<vector<long long>> diff(n + 2, vector<long long>(m + 2, 0));\n    while (q--) {\n        int x1, y1, x2, y2;\n        long long v;\n        cin >> x1 >> y1 >> x2 >> y2 >> v;\n        diff[x1][y1] += v;\n        diff[x1][y2 + 1] -= v;\n        diff[x2 + 1][y1] -= v;\n        diff[x2 + 1][y2 + 1] += v;\n    }\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= m; j++) {\n            if (j > 1)\n                cout << ' ';\n            cout << diff[i][j];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}","solver_104":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, q;\n    cin >> n >> m >> q;\n    vector<vector<long long>> a(n + 1, vector<long long>(m + 1, 0));\n    vector<vector<long long>> diff(n + 2, vector<long long>(m + 2, 0));\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            cin >> a[i][j];\n    while (q--) {\n        int x1, y1, x2, y2;\n        long long v;\n        cin >> x1 >> y1 >> x2 >> y2 >> v;\n        diff[x1][y1] += v;\n        diff[x1][y2 + 1] -= v;\n        diff[x2 + 1][y1] -= v;\n        diff[x2 + 1][y2 + 1] += v;\n    }\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];\n    for (int i = 1; i <= n; i++) {\n        for (int j = 1; j <= m; j++) {\n            if (j > 1)\n                cout << ' ';\n            cout << a[i][j] + diff[i][j];\n        }\n        cout << \"\\n\";\n    }\n    return 0;\n}","solver_105":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, q;\n    cin >> n >> m >> q;\n    vector<vector<long long>> diff(n + 2, vector<long long>(m + 2, 0));\n    while (q--) {\n        int x1, y1, x2, y2;\n        cin >> x1 >> y1 >> x2 >> y2;\n        diff[x1][y1]++;\n        diff[x1][y2 + 1]--;\n        diff[x2 + 1][y1]--;\n        diff[x2 + 1][y2 + 1]++;\n    }\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];\n    long long khongPhu = 0, maxPhu = 0;\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++) {\n            if (diff[i][j] == 0)\n                khongPhu++;\n            maxPhu = max(maxPhu, diff[i][j]);\n        }\n    cout << khongPhu << \" \" << maxPhu << \"\\n\";\n    return 0;\n}","solver_106":"#include <bits/stdc++.h>\nusing namespace std;\nint main() {\n    ios_base::sync_with_stdio(false);\n    cin.tie(nullptr);\n    int n, m, q;\n    long long K;\n    cin >> n >> m >> q >> K;\n    vector<vector<long long>> diff(n + 2, vector<long long>(m + 2, 0));\n    while (q--) {\n        int x1, y1, x2, y2;\n        long long v;\n        cin >> x1 >> y1 >> x2 >> y2 >> v;\n        diff[x1][y1] += v;\n        diff[x1][y2 + 1] -= v;\n        diff[x2 + 1][y1] -= v;\n        diff[x2 + 1][y2 + 1] += v;\n    }\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            diff[i][j] += diff[i - 1][j] + diff[i][j - 1] - diff[i - 1][j - 1];\n    long long ans = 0;\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            if (diff[i][j] >= K)\n                ans++;\n    cout << ans << \"\\n\";\n    return 0;\n}"};
    for (const [key, code] of Object.entries(formattedCode)) {
        if (window.OJ_SOLUTIONS[key]) window.OJ_SOLUTIONS[key].code = code;
    }
})();

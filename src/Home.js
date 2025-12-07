import React from "react";
import { Link } from "react-router-dom"; // 1. Added Link for navigation
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
// 2. Added Icons
import { Search, Bell } from "lucide-react";

const donationData = [
  { month: "Jan", amount: 4000 },
  { month: "Feb", amount: 3000 },
  { month: "Mar", amount: 5000 },
  { month: "Apr", amount: 2780 },
  { month: "May", amount: 1890 },
  { month: "Jun", amount: 2390 },
  { month: "Jul", amount: 3490 },
];

const recentDonors = [
  { id: 1, name: "Alice Johnson", amount: "$120", date: "2 mins ago", status: "Completed" },
  { id: 2, name: "Bob Smith", amount: "$50", date: "15 mins ago", status: "Pending" },
  { id: 3, name: "Charlie Brown", amount: "$500", date: "1 hour ago", status: "Completed" },
  { id: 4, name: "Diana Prince", amount: "$75", date: "3 hours ago", status: "Failed" },
  { id: 5, name: "Eva Green", amount: "$200", date: "5 hours ago", status: "Completed" },
];

const styles = {
  // --- Updated Page Layout ---
  page: { background: "#f5f6fa", minHeight: "100vh", fontFamily: "'Inter', sans-serif" },
  container: { padding: "30px", maxWidth: "1200px", margin: "0 auto" },
  
  // --- Navbar Styles (New) ---
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#fff",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
    marginBottom: "30px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
  },
  navLogo: {
    fontSize: "24px",
    fontWeight: "800",
    background: "linear-gradient(45deg, #4f46e5, #06b6d4)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    textDecoration: "none",
  },
  navLinks: {
    display: "flex",
    gap: "30px",
    alignItems: "center",
  },
  link: {
    textDecoration: "none",
    color: "#6b7280",
    fontWeight: "600",
    fontSize: "15px",
  },
  activeLink: {
    textDecoration: "none",
    color: "#4f46e5",
    fontWeight: "700",
    fontSize: "15px",
    borderBottom: "2px solid #4f46e5",
    paddingBottom: "4px",
  },
  navRight: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  iconBox: {
    padding: "8px",
    borderRadius: "50%",
    background: "#f3f4f6",
    color: "#6b7280",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  // --- Dashboard Styles ---
  heading: { fontSize: "28px", fontWeight: "700", marginBottom: "20px", color: "#1f2937" },
  cardRow: { display: "flex", gap: "20px", marginBottom: "30px", flexWrap: "wrap" },
  card: {
    flex: 1,
    minWidth: "250px",
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    transition: "transform 0.2s",
  },
  cardTitle: { fontSize: "14px", color: "#6b7280", fontWeight: "600", marginBottom: "8px" },
  cardValue: { fontSize: "28px", fontWeight: "800", color: "#111827", margin: 0 },

  grid: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr", // Chart takes more space
    gap: "24px",
    alignItems: "start",
  },
  chartCard: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    height: "400px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  tableCard: {
    background: "#fff",
    padding: "24px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  sectionTitle: { marginBottom: "20px", fontWeight: "700", fontSize: "18px", color: "#111827" },
  tableWrapper: { maxHeight: "320px", overflowY: "auto" },
  table: { width: "100%", borderCollapse: "separate", borderSpacing: "0 8px" },
  th: {
    textAlign: "left",
    padding: "12px",
    color: "#6b7280",
    fontSize: "13px",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },
  tr: { transition: "background 0.2s" },
  td: { padding: "12px", fontSize: "14px", color: "#374151", borderBottom: "1px solid #f3f4f6" },
  tdMuted: { padding: "12px", color: "#9ca3af", fontSize: "13px", borderBottom: "1px solid #f3f4f6" },
  tdDonor: { padding: "12px", display: "flex", alignItems: "center", gap: "12px", borderBottom: "1px solid #f3f4f6", fontWeight: "600", color: "#111827" },
  avatar: { width: "36px", height: "36px", borderRadius: "50%" },
  badge: {
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    display: "inline-block",
  },
  success: { background: "#dcfce7", color: "#166534" },
  warning: { background: "#fef3c7", color: "#92400e" },
  error: { background: "#fee2e2", color: "#991b1b" },
};

const Dashboard = () => {
  const totalDonations = donationData.reduce((acc, curr) => acc + curr.amount, 0);
  const totalDonors = recentDonors.length;

  return (
    <div style={styles.page}>
      {/* * --- ADDED NAVBAR START --- * */}
      <nav style={styles.navbar}>
        
        <Link to="/" style={styles.navLogo}>
         Dashboard Overview

        </Link>

        {/* Center Links */}
        <div style={styles.navLinks}>
          <Link to="/" style={styles.link}>Home</Link>
          <Link to="/dashboard" style={styles.activeLink}>Dashboard</Link>
          <Link style={styles.link}>Donors</Link>
          {/* <Link to="/reports" style={styles.link}>Reports</Link> */}
        </div>
        <button style={{padding: '10px 20px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'}}>Download Report</button>

        {/* Right Section */}
        <div style={styles.navRight}>
          <div style={styles.iconBox}><Search size={20} /></div>
          <div style={styles.iconBox}><Bell size={20} /></div>
          <img 
            src="https://ui-avatars.com/api/?name=Admin+User&background=4f46e5&color=fff" 
            style={styles.avatar} 
            alt="Profile" 
          />
        </div>
      </nav>
      {/* --- ADDED NAVBAR END --- */}

      <div style={styles.container}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '-25px'}}>
          
          {/* <button style={{padding: '10px 20px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', cursor: 'pointer'}}>Download Report</button> */}
        </div>

        {/* Cards */}
        <div style={styles.cardRow}>
          <div style={styles.card}>
            <p style={styles.cardTitle}>Total Donations</p>
            <h3 style={styles.cardValue}>${totalDonations.toLocaleString()}</h3>
          </div>

          <div style={styles.card}>
            <p style={styles.cardTitle}>Total Donors</p>
            <h3 style={styles.cardValue}>{totalDonors}</h3>
          </div>

          <div style={styles.card}>
            <p style={styles.cardTitle}>Growth Rate</p>
            <h3 style={{...styles.cardValue, color: '#16a34a'}}>+12.5%</h3>
          </div>
        </div>

        {/* Grid Section */}
        <div style={styles.grid}>
          {/* Chart */}
          <div style={styles.chartCard}>
            <h4 style={styles.sectionTitle}>Donation Trends</h4>

            <ResponsiveContainer width="100%" height="85%">
              <AreaChart data={donationData}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Area type="monotone" dataKey="amount" stroke="#4f46e5" strokeWidth={3} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Donors Table */}
          <div style={styles.tableCard}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px'}}>
               <h4 style={{...styles.sectionTitle, marginBottom: 0}}>Recent Donors</h4>
               <span style={{fontSize: '12px', color: '#4f46e5', fontWeight: '600', cursor: 'pointer'}}>View All</span>
            </div>

            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Donor</th>
                    <th style={styles.th}>Amount</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {recentDonors.map((d) => (
                    <tr key={d.id} style={styles.tr}>
                      <td style={styles.tdDonor}>
                        <img
                          src={`https://ui-avatars.com/api/?name=${d.name}&background=random&color=fff&size=40`}
                          alt={d.name}
                          style={styles.avatar}
                        />
                        <div>
                          <div style={{lineHeight: '1.2'}}>{d.name}</div>
                          <div style={{fontSize: '11px', color: '#9ca3af', fontWeight: '400'}}>{d.date}</div>
                        </div>
                      </td>

                      <td style={{...styles.td, fontWeight: '700'}}>{d.amount}</td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.badge,
                            ...(d.status === "Completed"
                              ? styles.success
                              : d.status === "Pending"
                              ? styles.warning
                              : styles.error),
                          }}
                        >
                          {d.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
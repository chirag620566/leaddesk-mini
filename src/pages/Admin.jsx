import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function Admin() {
  const navigate = useNavigate();

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        navigate("/login");
        return;
      }

      const { data, error: fetchError } = await supabase
        .from("leads")
        .select("*")
        .order("created_at", { ascending: false });

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setLeads(data || []);
      }

      setLoading(false);
    };

    loadDashboard();
  }, [navigate]);

  const updateStatus = async (id, status) => {
    setError("");

    const { error: updateError } = await supabase
      .from("leads")
      .update({ status })
      .eq("id", id);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setLeads((currentLeads) =>
      currentLeads.map((lead) =>
        lead.id === id ? { ...lead, status } : lead
      )
    );
  };

  const logout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const filteredLeads = leads.filter((lead) => {
    const query = search.toLowerCase();

    return (
      lead.name?.toLowerCase().includes(query) ||
      lead.email?.toLowerCase().includes(query) ||
      lead.message?.toLowerCase().includes(query)
    );
  });

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div>
          <div className="logo">
            LeadDesk<span>.</span>
          </div>
          <p>Lead management dashboard</p>
        </div>

        <button className="logout-btn" onClick={logout}>
          Log out
        </button>
      </header>

      <main className="admin-main">
        <div className="admin-title">
          <div>
            <p className="eyebrow">ADMIN DASHBOARD</p>
            <h1>Incoming leads</h1>
            <p>{leads.length} enquiries received</p>
          </div>

          <input
            className="search-box"
            type="search"
            placeholder="Search name, email or message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="admin-info">Loading leads...</p>
        ) : filteredLeads.length === 0 ? (
          <p className="admin-info">No leads found.</p>
        ) : (
          <div className="table-wrap">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Budget</th>
                  <th>Message</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead.id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.budget}</td>
                    <td className="message-cell">{lead.message}</td>

                    <td>
                      <select
                        className="status-select"
                        value={lead.status || "New"}
                        onChange={(e) =>
                          updateStatus(lead.id, e.target.value)
                        }
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}

export default Admin;
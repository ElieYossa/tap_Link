import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const WaterDistributionModule = buildModule("WaterDistributionModule", (m) => {
  const initialPrice = m.getParameter("initialPrice", 10);

  const waterDistribution = m.contract("WaterDistribution", [initialPrice]);

  return { waterDistribution };
});
export default WaterDistributionModule;